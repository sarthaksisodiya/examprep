import json,re
from pathlib import Path
from subprocess import run
import pdfplumber
from PIL import Image,ImageChops,ImageDraw

ROOT=Path.cwd();WORK=ROOT/'tmp/trusses-pdfs';SOURCE=WORK/'source';PAGE_DIR=WORK/'rendered'
OUT=ROOT/'assets/trusses-prompts';OUT.mkdir(parents=True,exist_ok=True);PAGE_DIR.mkdir(parents=True,exist_ok=True)
POPPLER=Path(r'C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1130-1169-0_26.1130.1169.0_x64__3k8sg7r9htsxt\dependencies\native\poppler\Library\bin\pdftoppm.exe')
LEVELS=[('basic','EM_Trusses_Objective_01_Basic.pdf','Basic Concepts','Foundation','BASIC',30,2),
        ('moderate','EM_Trusses_Objective_02_Moderate.pdf','Moderate Questions','Intermediate','MODERATE',45,3),
        ('advanced','EM_Trusses_Objective_03_Advanced.pdf','Advanced Questions','Challenge','ADVANCED',60,4)]
SCALE=180/72
REFERENCES={'advanced':{2:1,3:1,4:1,6:1,8:7,9:7,10:7}}

def normalize(text):return re.sub(r'\s+',' ',text.replace('\u00a0',' ')).strip()
def group_lines(words):
 rows=[]
 for word in sorted(words,key=lambda w:(w['top'],w['x0'])):
  row=next((r for r in rows if abs(r[0]-word['top'])<2.8),None)
  if row is None:row=[word['top'],[]];rows.append(row)
  row[1].append(word)
 return sorted(rows,key=lambda r:r[0])
def continuous_body(words):
 rows=group_lines(words);kept=[];previous=None
 for top,row in rows:
  if previous is not None and top-previous>22:break
  kept.extend(row);previous=top
 return sorted(kept,key=lambda w:(round(w['top']/3),w['x0']))
def text_from_words(words):return normalize(' '.join(' '.join(w['text'] for w in sorted(row,key=lambda w:w['x0'])) for _,row in group_lines(words)))
def trim_white(img):
 img=img.convert('RGB');diff=ImageChops.difference(img,Image.new('RGB',img.size,'white')).convert('L').point(lambda v:255 if v>12 else 0);box=diff.getbbox()
 if box:
  l,t,r,b=box;pad=14;img=img.crop((max(0,l-pad),max(0,t-pad),min(img.width,r+pad),min(img.height,b+pad)))
 return img
def scale_to_width(img,width=1200):
 return img.resize((width,max(1,round(img.height*width/img.width))),Image.Resampling.LANCZOS)
def answers_from_page(page):
 found={};current=None
 for line in (page.extract_text() or '').splitlines():
  m=re.match(r'^\s*(\d{1,2})\s+([A-D])(?:\s+(.*))?$',line)
  if m:
   current=int(m.group(1));found[current]={'letter':m.group(2),'parts':[m.group(3).strip()] if m.group(3) else []}
  elif current is not None and line.strip():found[current]['parts'].append(line.strip())
 return {n:{'letter':v['letter'],'explanation':normalize(' '.join(v['parts']))} for n,v in found.items()}
def option_text(words,tag,tags,next_top):
 left=tag['x0']<280
 ends=[o['top'] for o in tags if (o['x0']<280)==left and o['top']>tag['top']+2]
 end=min(ends,default=next_top)
 selected=[w for w in words if (104<=w['x0']<280 if left else 280<=w['x0']<493)
           and tag['top']-1<=w['top']<end-.7 and w['text'] not in ('(A)','(B)','(C)','(D)')]
 return text_from_words(selected)

all_levels=[]
for level,filename,name,level_name,difficulty,minutes,marks in LEVELS:
 pdf_path=SOURCE/filename;prefix=PAGE_DIR/f'{level}-page'
 run([str(POPPLER),'-png','-r','180',str(pdf_path),str(prefix)],check=True)
 page_images=sorted(PAGE_DIR.glob(f'{level}-page-*.png'),key=lambda p:int(p.stem.rsplit('-',1)[1]))
 questions=[]
 with pdfplumber.open(pdf_path) as pdf:
  answer_key=answers_from_page(pdf.pages[-1])
  for page_index,page in enumerate(pdf.pages[:-1]):
   words=page.extract_words(extra_attrs=['size'])
   anchors=sorted([w for w in words if w['x0']<100 and re.fullmatch(r'Q\.\d+',w['text'])],key=lambda w:w['top'])
   if not anchors:continue
   raster=Image.open(page_images[page_index]).convert('RGB')
   for i,anchor in enumerate(anchors):
    number=int(anchor['text'][2:]);next_top=anchors[i+1]['top'] if i+1<len(anchors) else page.height
    tags=[w for w in words if w['text'] in ('(A)','(B)','(C)','(D)') and anchor['top']<w['top']<next_top]
    by_letter={w['text'][1]:w for w in tags}
    if set(by_letter)!=set('ABCD'):raise ValueError(f'Missing choices in {level} question {number}: {set(by_letter)}')
    first_option=min(w['top'] for w in tags)
    raw_body=[w for w in words if 104<=w['x0']<493 and anchor['top']-1<=w['top']<first_option-.7 and w.get('size',0)>=8.85]
    body_words=continuous_body(raw_body)
    stem=text_from_words(body_words)
    options=[option_text(words,by_letter[ch],tags,next_top) for ch in 'ABCD']
    if not stem or any(not x for x in options):raise ValueError(f'Failed prompt/options extraction for {level} Q{number}')
    key=answer_key.get(number)
    if not key:raise ValueError(f'Missing answer key for {level} Q{number}')
    row_crop=trim_white(raster.crop((round(104*SCALE),round((anchor['top']-3)*SCALE),round(493*SCALE),round((first_option-3)*SCALE))))
    prompt_bottom=max((w['bottom'] for w in body_words),default=anchor['bottom'])
    text_crop=trim_white(raster.crop((round(104*SCALE),round((anchor['top']-3)*SCALE),round(493*SCALE),round((prompt_bottom+3)*SCALE))))
    has_figure=(first_option-prompt_bottom)>25
    figure_crop=None
    if has_figure:
     top=anchor['top']-3
     figure_raw=raster.crop((round(104*SCALE),round(top*SCALE),round(493*SCALE),round((first_option-3)*SCALE)))
     draw=ImageDraw.Draw(figure_raw)
     for word in body_words:
      pad=1.5*SCALE
      draw.rectangle((round((word['x0']-104)*SCALE-pad),round((word['top']-top)*SCALE-pad),round((word['x1']-104)*SCALE+pad),round((word['bottom']-top)*SCALE+pad)),fill='white')
     figure_crop=trim_white(figure_raw)
     if figure_crop.width<60 or figure_crop.height<25:figure_crop=None;has_figure=False
    questions.append({'number':number,'stem':stem,'options':options,'answer':'ABCD'.index(key['letter']),
                      'explanation':key['explanation'],'row_crop':row_crop,'text_crop':text_crop,'figure_crop':figure_crop,'has_figure':has_figure})
  questions.sort(key=lambda q:q['number'])
  if len(questions)!=10:raise ValueError(f'Expected 10 {level} questions, got {len(questions)}')
  refs=REFERENCES.get(level,{})
  figure_by_number={q['number']:q['figure_crop'] for q in questions if q['figure_crop'] is not None}
  for q in questions:
   ref=refs.get(q['number'])
   if ref:
    q['figure_crop']=figure_by_number.get(ref)
    if q['figure_crop'] is None:raise ValueError(f'{level} Q{q["number"]} references missing figure Q{ref}')
    text_image=scale_to_width(q['row_crop'],1120)
    figure_image=scale_to_width(q['figure_crop'],1120)
    canvas=Image.new('RGB',(1200,text_image.height+figure_image.height+78),'white')
    canvas.paste(text_image,((1200-text_image.width)//2,24))
    canvas.paste(figure_image,((1200-figure_image.width)//2,text_image.height+54))
   else:
    canvas=scale_to_width(q['row_crop'])
   canvas.save(OUT/f'{level}-q{q["number"]:02d}.png',optimize=True)
  all_levels.append({'id':f'em-trusses-{level}','levelId':level,'name':name,'level':level_name,'difficulty':difficulty,
    'duration':f'{minutes} min','timeLimitSeconds':minutes*60,'color':{'basic':'green','moderate':'blue','advanced':'violet'}[level],
    'subjectId':'mechanics','subject':'Engineering Mechanics','chapter':'Trusses','subtitle':f'10 objective questions · {minutes} min',
    'source':filename,'questions':[{'id':f'em-trusses-{level}-q{q["number"]:02d}','text':q['stem'],'type':'multiple-choice',
      'options':q['options'],'answer':q['answer'],'autoGrade':True,'marks':marks,'difficulty':difficulty,
      'explanation':q['explanation'],'source':'Student-provided practice question','sourcePaper':filename} for q in questions]})
  print(level,'rendered; direct figures:',','.join(str(q['number']) for q in questions if q['has_figure']),'linked figures:',','.join(f'{n}->{r}' for n,r in refs.items()))

out=ROOT/'engineering-mechanics-trusses-quiz-data.js'
out.write_text('// Engineering Mechanics: Trusses practice sets.\nwindow.MANIT_DATA.chapterQuizSets.push(...'+json.dumps(all_levels,ensure_ascii=False,indent=2)+' );\n',encoding='utf-8')
print('Wrote',out)
