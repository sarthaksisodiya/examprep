// Basic Concepts: Partial Derivatives (10 questions supplied by the student).
window.MANIT_DATA.chapterQuizSets.push({
  id: "math-partial-derivatives-basic",
  levelId: "basic",
  name: "Basic Concepts",
  level: "Foundation",
  difficulty: "BASIC",
  duration: "15 min",
  timeLimitSeconds: 900,
  color: "green",
  subjectId: "mathematics",
  subject: "Mathematics",
  chapter: "Partial Derivatives",
  subtitle: "10 objective questions · 15 min",
  source: "Student-provided question set",
  questions: [
    { id: "math-partials-basic-q01", text: "The formal definition of fₓ(a, b) is", options: ["\\(\\lim_{h\\to0}\\frac{f(a+h,b+h)-f(a,b)}{h}\\)", "\\(\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h}\\)", "\\(\\lim_{h\\to0}\\frac{f(a,b+h)-f(a,b)}{h}\\)", "\\(\\lim_{h\\to0}[f(a+h,b)-f(a,b)]\\)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "The partial derivative with respect to x varies only x, and the difference quotient is divided by h.", autoGrade: true },
    { id: "math-partials-basic-q02", text: "If f(x, y) = sin(xy), then fᵧ =", options: ["\\(y\\cos(xy)\\)", "\\(\\cos(xy)\\)", "\\(x\\cos(xy)\\)", "\\(-x\\cos(xy)\\)"], answer: 2, marks: 1, difficulty: "BASIC", explanation: "Differentiating with respect to y treats x as a constant, giving x cos(xy).", autoGrade: true },
    { id: "math-partials-basic-q03", text: "If fₓᵧ and fᵧₓ are both continuous at a point, then", options: ["\\(f_{xy}=-f_{yx}\\)", "\\(f_{xy}=f_{yx}\\)", "\\(f_{xy}=0\\)", "\\(f_{xy}\\ne f_{yx}\\)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "This is Clairaut's (Schwarz's) theorem on equality of mixed partials.", autoGrade: true },
    { id: "math-partials-basic-q04", text: "If u is a homogeneous function of degree n, Euler's theorem states that x uₓ + y uᵧ =", options: ["\\(u\\)", "\\(n\\)", "\\(nu\\)", "\\(n^2u\\)"], answer: 2, marks: 1, difficulty: "BASIC", explanation: "Euler's theorem gives x uₓ + y uᵧ = n u.", autoGrade: true },
    { id: "math-partials-basic-q05", text: "If z = x²y, x = t, y = t², then dz/dt at t = 1 is", options: ["2", "3", "4", "5"], answer: 2, marks: 1, difficulty: "BASIC", explanation: "z = t⁴, so dz/dt = 4t³ = 4 at t = 1.", autoGrade: true },
    { id: "math-partials-basic-q06", text: "If xy = 1, then dy/dx =", options: ["\\(\\frac{y}{x}\\)", "\\(-\\frac{y}{x}\\)", "\\(\\frac{x}{y}\\)", "\\(-\\frac{x}{y}\\)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "y = 1/x, so dy/dx = −1/x² = −y/x. Alternatively, −Fₓ/Fᵧ = −y/x.", autoGrade: true },
    { id: "math-partials-basic-q07", text: "If f(x, y) is differentiable at a point, then", options: ["f is continuous there, and fₓ and fᵧ exist there", "f is continuous there, but fₓ and fᵧ need not exist", "fₓ and fᵧ exist, but f need not be continuous", "neither continuity nor existence of partials is guaranteed"], answer: 0, marks: 1, difficulty: "BASIC", explanation: "Differentiability implies continuity and existence of both partial derivatives. The converse is false.", autoGrade: true },
    { id: "math-partials-basic-q08", text: "The stationary point of f(x, y) = x² + y² − 2x is", options: ["(0, 0)", "(1, 0)", "(0, 1)", "(1, 1)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "fₓ = 2x − 2 = 0 and fᵧ = 2y = 0 give (1, 0).", autoGrade: true },
    { id: "math-partials-basic-q09", text: "In Lagrange's method, to extremise f subject to g(x, y) = 0, we solve", options: ["\\(f_x=f_y=0\\)", "\\(\\nabla f=\\lambda\\nabla g,\\quad g=0\\)", "\\(\\nabla f=\\nabla g\\)", "\\(f=\\lambda g\\)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "At a constrained extremum, the gradients of f and g are parallel, so ∇f = λ∇g, and the point must also satisfy g = 0.", autoGrade: true },
    { id: "math-partials-basic-q10", text: "In the Maclaurin expansion of f(x, y) = e^(2x+y), the coefficient of x² is", options: ["1/2", "1", "2", "4"], answer: 2, marks: 1, difficulty: "BASIC", explanation: "The coefficient of x² is fₓₓ(0, 0)/2! = 4/2 = 2.", autoGrade: true }
  ]
});
