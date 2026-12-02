// Engineering Mechanics: Trusses practice sets.
window.MANIT_DATA.chapterQuizSets.push(...[
  {
    "id": "em-trusses-basic",
    "levelId": "basic",
    "name": "Basic Concepts",
    "level": "Foundation",
    "difficulty": "BASIC",
    "duration": "30 min",
    "timeLimitSeconds": 1800,
    "color": "green",
    "subjectId": "mechanics",
    "subject": "Engineering Mechanics",
    "chapter": "Trusses",
    "subtitle": "10 objective questions · 30 min",
    "source": "EM_Trusses_Objective_01_Basic.pdf",
    "questions": [
      {
        "id": "em-trusses-basic-q01",
        "text": "A plane truss is a perfect (just-stiff) frame if the number of members m and joints j satisfy",
        "type": "multiple-choice",
        "options": [
          "m = 2j − 3",
          "m = 2j − 2",
          "m = 3j − 2",
          "m = j − 3"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Perfect frame: m = 2j − 3.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      },
      {
        "id": "em-trusses-basic-q02",
        "text": "A perfect plane truss has 6 joints. The number of members is",
        "type": "multiple-choice",
        "options": [
          "10",
          "8",
          "9",
          "12"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "m = 2j − 3 = 12 − 3 = 9.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      },
      {
        "id": "em-trusses-basic-q03",
        "text": "A plane frame has 7 joints and 10 members. It is a",
        "type": "multiple-choice",
        "options": [
          "perfect frame",
          "deficient frame",
          "redundant frame",
          "mechanism with no deficiency"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Required m = 2(7) − 3 = 11. Since 10 < 11, the frame is deficient.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      },
      {
        "id": "em-trusses-basic-q04",
        "text": "Which of the following is NOT an assumption made in the analysis of a perfect frame?",
        "type": "multiple-choice",
        "options": [
          "Members are connected by frictionless pin joints",
          "Loads act only at the joints",
          "Weights of members are neglected",
          "Joints are rigid and members resist bending moment"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Joints are assumed to be smooth pins, so members carry only axial force.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      },
      {
        "id": "em-trusses-basic-q05",
        "text": "In the method of joints, the independent equilibrium equations available at each joint are",
        "type": "multiple-choice",
        "options": [
          "ΣFx = 0, ΣFy = 0 and ΣM = 0",
          "ΣFx = 0 and ΣFy = 0",
          "ΣM = 0 only",
          "ΣFy = 0 only"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Forces at a joint are concurrent, so only two force equations apply.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      },
      {
        "id": "em-trusses-basic-q06",
        "text": "At joint J shown, members JA and JB are collinear and there is no external load. The force in member JC is",
        "type": "multiple-choice",
        "options": [
          "equal to JA",
          "equal to JB",
          "zero",
          "equal to JA + JB"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Resolve perpendicular to the collinear members: only JC has a component there, so it must be zero.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      },
      {
        "id": "em-trusses-basic-q07",
        "text": "For the truss shown, the reaction at support A is",
        "type": "multiple-choice",
        "options": [
          "10 kN",
          "2.5 kN",
          "8 kN",
          "5 kN"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "By symmetry/moments, each vertical reaction = 5 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      },
      {
        "id": "em-trusses-basic-q08",
        "text": "For the truss shown, the force in member AC is",
        "type": "multiple-choice",
        "options": [
          "6.01 kN, compressive",
          "6.01 kN, tensile",
          "3.33 kN, compressive",
          "9.01 kN, compressive"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Method of joints / sections: member AC = 6.01 kN (compressive). Joint A: F sinθ = 5 with sinθ = 3/3.606.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      },
      {
        "id": "em-trusses-basic-q09",
        "text": "For the truss shown, the force in member AB is",
        "type": "multiple-choice",
        "options": [
          "3.33 kN, compressive",
          "3.33 kN, tensile",
          "6.01 kN, tensile",
          "5.00 kN, tensile"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Method of joints / sections: member AB = 3.33 kN (tensile). Joint A: AB = AC cosθ.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      },
      {
        "id": "em-trusses-basic-q10",
        "text": "In the method of sections (Ritter’s method), the section is generally passed through not more than",
        "type": "multiple-choice",
        "options": [
          "two members with unknown forces",
          "four members with unknown forces",
          "three members with unknown forces",
          "one member only"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Only three independent equilibrium equations exist for the cut part.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_01_Basic.pdf"
      }
    ]
  },
  {
    "id": "em-trusses-moderate",
    "levelId": "moderate",
    "name": "Moderate Questions",
    "level": "Intermediate",
    "difficulty": "MODERATE",
    "duration": "45 min",
    "timeLimitSeconds": 2700,
    "color": "blue",
    "subjectId": "mechanics",
    "subject": "Engineering Mechanics",
    "chapter": "Trusses",
    "subtitle": "10 objective questions · 45 min",
    "source": "EM_Trusses_Objective_02_Moderate.pdf",
    "questions": [
      {
        "id": "em-trusses-moderate-q01",
        "text": "The truss shown has 4 joints and 5 members. It is a",
        "type": "multiple-choice",
        "options": [
          "deficient frame",
          "perfect frame",
          "redundant frame C",
          "mechanism"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "2j − 3 = 5 = m, so it is perfect.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-trusses-moderate-q02",
        "text": "For the truss shown, the reaction at B is",
        "type": "multiple-choice",
        "options": [
          "12 kN",
          "3.0 kN",
          "6 kN",
          "9 kN"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "By symmetry/moments, each vertical reaction = 6 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-trusses-moderate-q03",
        "text": "For the truss shown, the force in the vertical member CD is",
        "type": "multiple-choice",
        "options": [
          "12.00 kN, compressive",
          "6.00 kN, tensile",
          "8.49 kN, compressive C",
          "12.00 kN, tensile"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Method of joints / sections: member CD = 12.00 kN (tensile). Joint D: ΣFy = 0.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-trusses-moderate-q04",
        "text": "For the truss shown, the force in member AC is",
        "type": "multiple-choice",
        "options": [
          "8.49 kN, compressive",
          "8.49 kN, tensile",
          "6.00 kN, compressive C",
          "12.00 kN, tensile"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Method of joints / sections: member AC = 8.49 kN (compressive). Joint A: F sin45° = 6.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-trusses-moderate-q05",
        "text": "For the truss shown, the force in member AD is",
        "type": "multiple-choice",
        "options": [
          "6.00 kN, compressive",
          "6.00 kN, tensile",
          "8.49 kN, tensile",
          "12.00 kN, compressive"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Method of joints / sections: member AD = 6.00 kN (tensile). Joint A: AD = AC cos45°.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-trusses-moderate-q06",
        "text": "For the truss shown, the force in member BC is",
        "type": "multiple-choice",
        "options": [
          "8.49 kN, tensile",
          "6.00 kN, compressive",
          "8.49 kN, compressive",
          "12.00 kN, tensile"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Method of joints / sections: member BC = 8.49 kN (compressive). Symmetry with AC.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-trusses-moderate-q07",
        "text": "In the method of sections, to find the force in one cut member directly, moments are taken about the point where",
        "type": "multiple-choice",
        "options": [
          "the other two cut members meet",
          "all three cut members meet",
          "the cut member itself meets a support",
          "two supports meet always"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Their lines of action pass through that point, so they drop out of the moment equation.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-trusses-moderate-q08",
        "text": "In a Pratt truss under vertical gravity loads, the inclined web members (diagonals) are generally in",
        "type": "multiple-choice",
        "options": [
          "compression",
          "bending",
          "tension",
          "zero force"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Pratt diagonals slope down toward the centre and are in tension; verticals are in compression.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-trusses-moderate-q09",
        "text": "A plane frame with 5 joints and 8 members is a",
        "type": "multiple-choice",
        "options": [
          "perfect frame",
          "redundant frame",
          "deficient frame",
          "statically determinate truss"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Required m = 2(5) − 3 = 7. Since 8 > 7, it is redundant.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-trusses-moderate-q10",
        "text": "A truss with one hinged support and one roller support has how many support reaction components in total?",
        "type": "multiple-choice",
        "options": [
          "3",
          "2",
          "4",
          "5"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Hinge gives 2 (horizontal and vertical), roller gives 1.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_02_Moderate.pdf"
      }
    ]
  },
  {
    "id": "em-trusses-advanced",
    "levelId": "advanced",
    "name": "Advanced Questions",
    "level": "Challenge",
    "difficulty": "ADVANCED",
    "duration": "60 min",
    "timeLimitSeconds": 3600,
    "color": "violet",
    "subjectId": "mechanics",
    "subject": "Engineering Mechanics",
    "chapter": "Trusses",
    "subtitle": "10 objective questions · 60 min",
    "source": "EM_Trusses_Objective_03_Advanced.pdf",
    "questions": [
      {
        "id": "em-trusses-advanced-q01",
        "text": "For the Warren truss shown, the reaction at A is",
        "type": "multiple-choice",
        "options": [
          "20 kN",
          "10 kN",
          "5.0 kN",
          "15 kN"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "By symmetry/moments, each vertical reaction = 10 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-trusses-advanced-q02",
        "text": "The force in member AC is",
        "type": "multiple-choice",
        "options": [
          "12.02 kN, tensile",
          "6.67 kN, compressive",
          "12.02 kN, compressive",
          "13.33 kN, tensile"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Method of joints / sections: member AC = 12.02 kN (compressive). Joint A: F sinθ = 10 with sinθ = 3/3.606.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-trusses-advanced-q03",
        "text": "The force in member AD is",
        "type": "multiple-choice",
        "options": [
          "6.67 kN, tensile",
          "6.67 kN, compressive",
          "12.02 kN, tensile",
          "13.33 kN, compressive"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Method of joints / sections: member AD = 6.67 kN (tensile). Joint A: AD = AC cosθ.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-trusses-advanced-q04",
        "text": "The force in member CD is",
        "type": "multiple-choice",
        "options": [
          "12.02 kN, compressive",
          "6.67 kN, tensile",
          "13.33 kN, compressive",
          "12.02 kN, tensile"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Method of joints / sections: member CD = 12.02 kN (tensile). Joint C: equilibrium with AC and CE.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-trusses-advanced-q05",
        "text": "For the truss shown, the force in the top member CE (found by passing a section through CE, DC and AD and taking moments about D) is",
        "type": "multiple-choice",
        "options": [
          "13.33 kN, tensile",
          "13.33 kN, compressive",
          "6.67 kN, compressive",
          "20.00 kN, tensile"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Section through CE, CD, AD. ΣM_D = 0: 10 × 4 = F × 3, so F = 13.33 kN (compressive).",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-trusses-advanced-q06",
        "text": "In the truss of Q.1, the force in member DB equals",
        "type": "multiple-choice",
        "options": [
          "the force in AD, compressive",
          "the force in AD, tensile",
          "zero",
          "the force in CD"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "By symmetry of geometry and loading, DB = AD.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-trusses-advanced-q07",
        "text": "For the Warren truss with 12 kN loads at C and E (figure shown), the force in member AC is",
        "type": "multiple-choice",
        "options": [
          "14.42 kN, tensile",
          "14.42 kN, compressive",
          "8.00 kN, compressive",
          "21.63 kN, compressive"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Method of joints / sections: member AC = 14.42 kN (compressive). Reaction at A = 12 kN. Joint A: F sinθ = 12.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-trusses-advanced-q08",
        "text": "For the loading of Q.7, the force in the top member CE is",
        "type": "multiple-choice",
        "options": [
          "8.00 kN, tensile",
          "14.42 kN, compressive",
          "12.00 kN, compressive",
          "8.00 kN, compressive"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Method of joints / sections: member CE = 8.00 kN (compressive). Section through CE, DE, DB or joint analysis with symmetry.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-trusses-advanced-q09",
        "text": "For the loading of Q.7, the force in member AD is",
        "type": "multiple-choice",
        "options": [
          "8.00 kN, compressive",
          "14.42 kN, tensile",
          "8.00 kN, tensile",
          "12.00 kN, tensile"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Method of joints / sections: member AD = 8.00 kN (tensile). Joint A: AD = AC cosθ.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-trusses-advanced-q10",
        "text": "For the loading of Q.7, the force in member CD is",
        "type": "multiple-choice",
        "options": [
          "0.00 kN, compressive",
          "0.00 kN, tensile",
          "8.00 kN, compressive",
          "14.42 kN, tensile"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Method of joints / sections: member CD = 0.00 kN (compressive). Joint C: vertical and horizontal equilibrium.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_Trusses_Objective_03_Advanced.pdf"
      }
    ]
  }
] );
