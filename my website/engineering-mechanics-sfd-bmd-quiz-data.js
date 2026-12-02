// Engineering Mechanics: SFD and BMD quiz sets.
window.MANIT_DATA.chapterQuizSets.push(...[
  {
    "id": "em-sfd-bmd-basic",
    "levelId": "basic",
    "name": "Basic Concepts",
    "level": "Foundation",
    "difficulty": "BASIC",
    "duration": "30 min",
    "timeLimitSeconds": 1800,
    "color": "green",
    "subjectId": "mechanics",
    "subject": "Engineering Mechanics",
    "chapter": "SFD and BMD",
    "subtitle": "10 objective questions · 30 min",
    "source": "EM_SFD_BMD_Objective_01_Basic.pdf",
    "questions": [
      {
        "id": "em-sfd-bmd-basic-q01",
        "text": "The shear force at a section of a beam is the",
        "type": "multiple-choice",
        "options": [
          "sum of the moments on one side of the section",
          "algebraic sum of the vertical forces on either side of the section",
          "sum of the horizontal forces on one side",
          "product of load and span"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Shear force = algebraic sum of vertical forces on one side of the section.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      },
      {
        "id": "em-sfd-bmd-basic-q02",
        "text": "The bending moment at a section is the",
        "type": "multiple-choice",
        "options": [
          "algebraic sum of the moments of the forces on one side of the section about the section",
          "algebraic sum of vertical forces on one side",
          "sum of the support reactions",
          "moment of the total load about the left support"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Bending moment = algebraic sum of moments about the section of forces on one side.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      },
      {
        "id": "em-sfd-bmd-basic-q03",
        "text": "By the usual sign convention, a bending moment that causes the beam to bend concave upward (sagging) is",
        "type": "multiple-choice",
        "options": [
          "negative",
          "zero",
          "positive",
          "always maximum"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Sagging is positive and hogging is negative.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      },
      {
        "id": "em-sfd-bmd-basic-q04",
        "text": "The relation between shear force V and bending moment M is",
        "type": "multiple-choice",
        "options": [
          "dM/dx = V",
          "dV/dx = M",
          "M = dV/dx",
          "V = d²M/dx²"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "The slope of the BMD equals the shear force at that section.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      },
      {
        "id": "em-sfd-bmd-basic-q05",
        "text": "For a cantilever carrying a point load at its free end, the shear force diagram is",
        "type": "multiple-choice",
        "options": [
          "a triangle",
          "a parabola",
          "a straight line through zero",
          "a rectangle (constant shear)"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "The shear force equals the load everywhere along the span.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      },
      {
        "id": "em-sfd-bmd-basic-q06",
        "text": "Under a uniformly distributed load, the bending moment diagram is",
        "type": "multiple-choice",
        "options": [
          "a straight line",
          "a parabola",
          "a rectangle",
          "a cubic curve"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Shear varies linearly, so moment varies parabolically.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      },
      {
        "id": "em-sfd-bmd-basic-q07",
        "text": "For the simply supported beam shown, the reaction at A is",
        "type": "multiple-choice",
        "options": [
          "12 kN",
          "3 kN",
          "6 kN",
          "9 kN"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "Symmetry: each reaction = 12/2 = 6 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      },
      {
        "id": "em-sfd-bmd-basic-q08",
        "text": "For the beam of Q.7, the maximum bending moment is",
        "type": "multiple-choice",
        "options": [
          "18 kN·m",
          "36 kN·m",
          "9 kN·m",
          "12 kN·m"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "M = WL/4 = 12 × 6/4 = 18 kN·m at midspan.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      },
      {
        "id": "em-sfd-bmd-basic-q09",
        "text": "For the cantilever shown (fixed at the left end), the maximum bending moment and its location are",
        "type": "multiple-choice",
        "options": [
          "40 kN·m at the free end",
          "10 kN·m at the fixed end",
          "20 kN·m at midspan",
          "40 kN·m at the fixed end"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "M = 10 × 4 = 40 kN·m (hogging), at the fixed end.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      },
      {
        "id": "em-sfd-bmd-basic-q10",
        "text": "A point of contraflexure is a point where",
        "type": "multiple-choice",
        "options": [
          "the shear force is maximum",
          "the bending moment changes sign",
          "the beam is fixed",
          "the load is applied"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 2,
        "difficulty": "BASIC",
        "explanation": "At contraflexure the bending moment changes from sagging to hogging or the reverse.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_01_Basic.pdf"
      }
    ]
  },
  {
    "id": "em-sfd-bmd-moderate",
    "levelId": "moderate",
    "name": "Moderate Questions",
    "level": "Intermediate",
    "difficulty": "MODERATE",
    "duration": "45 min",
    "timeLimitSeconds": 2700,
    "color": "blue",
    "subjectId": "mechanics",
    "subject": "Engineering Mechanics",
    "chapter": "SFD and BMD",
    "subtitle": "10 objective questions · 45 min",
    "source": "EM_SFD_BMD_Objective_02_Moderate.pdf",
    "questions": [
      {
        "id": "em-sfd-bmd-moderate-q01",
        "text": "For the simply supported beam with a UDL of 4 kN/m over 6 m, the maximum bending moment is",
        "type": "multiple-choice",
        "options": [
          "18 kN·m",
          "24 kN·m",
          "12 kN·m",
          "36 kN·m"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "M = wL²/8 = 4 × 36/8 = 18 kN·m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-sfd-bmd-moderate-q02",
        "text": "For the beam of Q.1, the shear force at 1 m from A is",
        "type": "multiple-choice",
        "options": [
          "12 kN",
          "8 kN",
          "4 kN",
          "10 kN"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "R_A = 12 kN. V = 12 − 4 × 1 = 8 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-sfd-bmd-moderate-q03",
        "text": "For the cantilever shown (UDL 5 kN/m over 3 m), the bending moment at the fixed end is",
        "type": "multiple-choice",
        "options": [
          "15 kN·m",
          "45 kN·m",
          "22.5 kN·m",
          "7.5 kN·m"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "M = wL²/2 = 5 × 9/2 = 22.5 kN·m (hogging).",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-sfd-bmd-moderate-q04",
        "text": "For the beam shown, the reaction at A is",
        "type": "multiple-choice",
        "options": [
          "15 kN",
          "5 kN",
          "10 kN",
          "20 kN"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Moments about B: R_A × 8 = 20 × 6, so R_A = 15 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-sfd-bmd-moderate-q05",
        "text": "For the beam of Q.4, the bending moment under the load is",
        "type": "multiple-choice",
        "options": [
          "40 kN·m",
          "30 kN·m",
          "20 kN·m",
          "45 kN·m"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "M = R_A × 2 = 15 × 2 = 30 kN·m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-sfd-bmd-moderate-q06",
        "text": "For the beam shown (6 kN/m over the first 3 m), the reaction at A is",
        "type": "multiple-choice",
        "options": [
          "9.00 kN",
          "4.50 kN",
          "13.5 kN",
          "18 kN"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Moments about B: R_A × 6 = 18 × 4.5, so R_A = 13.5 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-sfd-bmd-moderate-q07",
        "text": "For the beam of Q.6, the maximum bending moment occurs at a distance from A of",
        "type": "multiple-choice",
        "options": [
          "1.50 m",
          "2.25 m",
          "3.00 m",
          "1.00 m"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "SF = 0: 13.5 − 6x = 0, so x = 2.25 m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-sfd-bmd-moderate-q08",
        "text": "For the beam of Q.6, the maximum bending moment is",
        "type": "multiple-choice",
        "options": [
          "27.00 kN·m",
          "20.25 kN·m",
          "15.19 kN·m",
          "13.50 kN·m"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "M = 13.5 × 2.25 − 6 × 2.25²/2 = 15.19 kN·m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-sfd-bmd-moderate-q09",
        "text": "The bending moment is maximum at a section where",
        "type": "multiple-choice",
        "options": [
          "the shear force is zero or changes sign",
          "the load is maximum",
          "the beam is supported",
          "the deflection is zero"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "Since dM/dx = V, M has an extremum where V = 0 and changes sign.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      },
      {
        "id": "em-sfd-bmd-moderate-q10",
        "text": "Under a UDL of intensity w, the slope of the shear force diagram is",
        "type": "multiple-choice",
        "options": [
          "+w",
          "zero",
          "w x",
          "−w"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 3,
        "difficulty": "MODERATE",
        "explanation": "dV/dx = −w.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_02_Moderate.pdf"
      }
    ]
  },
  {
    "id": "em-sfd-bmd-advanced",
    "levelId": "advanced",
    "name": "Advanced Questions",
    "level": "Challenge",
    "difficulty": "ADVANCED",
    "duration": "60 min",
    "timeLimitSeconds": 3600,
    "color": "violet",
    "subjectId": "mechanics",
    "subject": "Engineering Mechanics",
    "chapter": "SFD and BMD",
    "subtitle": "10 objective questions · 60 min",
    "source": "EM_SFD_BMD_Objective_03_Advanced.pdf",
    "questions": [
      {
        "id": "em-sfd-bmd-advanced-q01",
        "text": "For the overhanging beam shown (A hinged, B roller, 10 kN/m over AB, 20 kN at C), the reaction at B is",
        "type": "multiple-choice",
        "options": [
          "40 kN",
          "50 kN",
          "60 kN",
          "30 kN"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Moments about A: R_B × 4 = 10 × 4 × 2 + 20 × 6 = 200, so R_B = 50 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-sfd-bmd-advanced-q02",
        "text": "For the beam of Q.1, the reaction at A is",
        "type": "multiple-choice",
        "options": [
          "50 kN",
          "20 kN",
          "10 kN",
          "60 kN"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "R_A = (40 + 20) − 50 = 10 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-sfd-bmd-advanced-q03",
        "text": "For the beam of Q.1, the shear force just to the left of B has magnitude",
        "type": "multiple-choice",
        "options": [
          "30 kN",
          "10 kN",
          "50 kN",
          "20 kN"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "V = 10 − 10 × 4 = −30 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-sfd-bmd-advanced-q04",
        "text": "For the beam of Q.1, the shear force just to the right of B is",
        "type": "multiple-choice",
        "options": [
          "−20 kN",
          "+20 kN",
          "+30 kN",
          "+50 kN"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "V = −30 + 50 = +20 kN, constant up to C where the 20 kN load brings it to zero.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-sfd-bmd-advanced-q05",
        "text": "For the beam of Q.1, the bending moment at B is",
        "type": "multiple-choice",
        "options": [
          "40 kN·m sagging",
          "20 kN·m hogging",
          "40 kN·m hogging",
          "60 kN·m hogging"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "M_B = −20 × 2 = −40 kN·m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-sfd-bmd-advanced-q06",
        "text": "For the beam of Q.1, the shear force is zero in span AB at a distance from A of",
        "type": "multiple-choice",
        "options": [
          "2.0 m",
          "0.5 m",
          "4.0 m",
          "1.0 m"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "10 − 10x = 0, so x = 1 m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-sfd-bmd-advanced-q07",
        "text": "For the beam of Q.1, the maximum sagging bending moment is",
        "type": "multiple-choice",
        "options": [
          "5 kN·m",
          "10 kN·m",
          "20 kN·m",
          "40 kN·m"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "M = 10 × 1 − 10 × 1²/2 = 5 kN·m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-sfd-bmd-advanced-q08",
        "text": "For the beam of Q.1, the point of contraflexure from A is at",
        "type": "multiple-choice",
        "options": [
          "1.0 m",
          "2.0 m",
          "3.0 m",
          "4.0 m"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "M = 10x − 5x² = 0 gives x = 2 m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-sfd-bmd-advanced-q09",
        "text": "The simply supported beam shown carries a clockwise couple of 30 kN·m at midspan. The vertical reactions are",
        "type": "multiple-choice",
        "options": [
          "15 kN upward at each support",
          "5 kN upward at A and 5 kN downward at B",
          "5 kN downward at A and 5 kN upward at B",
          "zero at both supports"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "ΣM about B: R_A × 6 + 30 = 0 (clockwise couple), so R_A = −5 kN (downward) and R_B = +5 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      },
      {
        "id": "em-sfd-bmd-advanced-q10",
        "text": "For the beam of Q.9, the bending moment just to the right of the couple is",
        "type": "multiple-choice",
        "options": [
          "−15 kN·m",
          "+30 kN·m",
          "zero",
          "+15 kN·m"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "ADVANCED",
        "explanation": "Left of the couple M = −5 × 3 = −15; the clockwise couple adds +30, giving +15 kN·m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_03_Advanced.pdf"
      }
    ]
  },
  {
    "id": "em-sfd-bmd-mixed",
    "levelId": "mixed",
    "name": "Mixed Practice",
    "level": "Mixed",
    "difficulty": "MIXED",
    "duration": "60 min",
    "timeLimitSeconds": 3600,
    "color": "orange",
    "subjectId": "mechanics",
    "subject": "Engineering Mechanics",
    "chapter": "SFD and BMD",
    "subtitle": "10 objective questions · 60 min",
    "source": "EM_SFD_BMD_Objective_04_Mixed.pdf",
    "questions": [
      {
        "id": "em-sfd-bmd-mixed-q01",
        "text": "At a point of contraflexure",
        "type": "multiple-choice",
        "options": [
          "the bending moment is zero and changes sign",
          "the shear force is maximum",
          "the deflection is maximum",
          "the bending moment is maximum"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "Definition of contraflexure.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      },
      {
        "id": "em-sfd-bmd-mixed-q02",
        "text": "If w is the intensity of distributed load, the relation between load and shear force is",
        "type": "multiple-choice",
        "options": [
          "w = dM/dx",
          "w = −dV/dx",
          "w = V·x",
          "w = −dM/dV"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "Differentiating V with respect to x gives −w.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      },
      {
        "id": "em-sfd-bmd-mixed-q03",
        "text": "For the simply supported beam shown, the maximum bending moment is",
        "type": "multiple-choice",
        "options": [
          "36 kN·m",
          "9 kN·m",
          "18 kN·m",
          "12 kN·m"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "M = WL/4 = 18 kN·m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      },
      {
        "id": "em-sfd-bmd-mixed-q04",
        "text": "For the cantilever shown (UDL 5 kN/m over 3 m), the shear force at the fixed end is",
        "type": "multiple-choice",
        "options": [
          "15 kN",
          "5 kN",
          "7.5 kN",
          "22.5 kN"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "V = wL = 5 × 3 = 15 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      },
      {
        "id": "em-sfd-bmd-mixed-q05",
        "text": "For the overhanging beam shown, the reaction at A is",
        "type": "multiple-choice",
        "options": [
          "50 kN",
          "10 kN",
          "20 kN",
          "60 kN"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "R_A = 60 − 50 = 10 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      },
      {
        "id": "em-sfd-bmd-mixed-q06",
        "text": "For the beam of Q.5, the bending moment at B is",
        "type": "multiple-choice",
        "options": [
          "40 kN·m sagging",
          "20 kN·m hogging",
          "40 kN·m hogging",
          "60 kN·m hogging"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "M_B = −20 × 2 = −40 kN·m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      },
      {
        "id": "em-sfd-bmd-mixed-q07",
        "text": "For the beam shown (6 kN/m over 3 m from A), the reaction at B is",
        "type": "multiple-choice",
        "options": [
          "4.5 kN",
          "9 kN",
          "13.5 kN",
          "18 kN"
        ],
        "answer": 0,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "R_B = 18 − 13.5 = 4.5 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      },
      {
        "id": "em-sfd-bmd-mixed-q08",
        "text": "For the beam of Q.7, the maximum bending moment is",
        "type": "multiple-choice",
        "options": [
          "27.00 kN·m",
          "13.50 kN·m",
          "20.25 kN·m",
          "15.19 kN·m"
        ],
        "answer": 3,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "SF = 0 at x = 2.25 m; M = 15.19 kN·m.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      },
      {
        "id": "em-sfd-bmd-mixed-q09",
        "text": "At a section where a pure couple is applied on a beam, the",
        "type": "multiple-choice",
        "options": [
          "SFD shows a sudden jump while the BMD is unchanged",
          "BMD shows a sudden jump equal to the couple while the SFD is unchanged",
          "both diagrams show no change",
          "BMD becomes zero"
        ],
        "answer": 1,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "A concentrated couple causes a step in the BMD only.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      },
      {
        "id": "em-sfd-bmd-mixed-q10",
        "text": "For the beam shown (20 kN at 2 m from A, span 8 m), the shear force between the load and support B is",
        "type": "multiple-choice",
        "options": [
          "+15 kN",
          "−15 kN",
          "−5 kN",
          "+5 kN"
        ],
        "answer": 2,
        "autoGrade": true,
        "marks": 4,
        "difficulty": "MIXED",
        "explanation": "R_A = 15, R_B = 5. Just right of the load V = 15 − 20 = −5 kN.",
        "source": "Student-provided practice question",
        "sourcePaper": "EM_SFD_BMD_Objective_04_Mixed.pdf"
      }
    ]
  }
] );
