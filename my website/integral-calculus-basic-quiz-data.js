// Basic Concepts: Integral Calculus (10 questions supplied by the student).
window.MANIT_DATA.chapterQuizSets.push({
  id: "math-integral-calculus-basic",
  levelId: "basic",
  name: "Basic Concepts",
  level: "Foundation",
  difficulty: "BASIC",
  duration: "15 min",
  timeLimitSeconds: 900,
  color: "green",
  subjectId: "mathematics",
  subject: "Mathematics",
  chapter: "Integral Calculus",
  subtitle: "10 objective questions · 15 min",
  source: "Student-provided question set",
  questions: [
    { id: "math-integral-basic-q01", text: "The Jacobian ∂(x, y, z)/∂(r, θ, z) for cylindrical coordinates is", options: ["1", "r", "r²", "r sin θ"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "x = r cos θ, y = r sin θ and z = z give a Jacobian of r.", autoGrade: true },
    { id: "math-integral-basic-q02", text: "∫₀¹ ∫₀¹ xy dy dx =", options: ["1", "\\(\\frac{1}{2}\\)", "\\(\\frac{1}{4}\\)", "\\(\\frac{1}{8}\\)"], answer: 2, marks: 1, difficulty: "BASIC", explanation: "∫₀¹ x dx · ∫₀¹ y dy = (1/2)(1/2) = 1/4.", autoGrade: true },
    { id: "math-integral-basic-q03", text: "The area of a plane region R using a double integral is", options: ["\\(\\iint_R x\\,dA\\)", "\\(\\iint_R dA\\)", "\\(\\iint_R xy\\,dA\\)", "\\(\\iint_R r\\,dA\\) (in Cartesian coordinates)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "Area = ∬ᵣ dA, which is the integral of 1 over R.", autoGrade: true },
    { id: "math-integral-basic-q04", text: "In polar coordinates, dx dy is replaced by", options: ["\\(dr\\,d\\theta\\)", "\\(r\\,dr\\,d\\theta\\)", "\\(r^2\\,dr\\,d\\theta\\)", "\\(\\frac{1}{r}\\,dr\\,d\\theta\\)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "The area element in polar coordinates is r dr dθ.", autoGrade: true },
    { id: "math-integral-basic-q05", text: "Γ(5) =", options: ["4", "24", "120", "6"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "Γ(n) = (n − 1)!, so Γ(5) = 4! = 24.", autoGrade: true },
    { id: "math-integral-basic-q06", text: "The relation between the Beta and Gamma functions is B(m, n) =", options: ["\\(\\frac{\\Gamma(m+n)}{\\Gamma(m)\\Gamma(n)}\\)", "\\(\\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}\\)", "\\(\\Gamma(m)\\Gamma(n)\\)", "\\(\\frac{\\Gamma(m+n)}{\\Gamma(m)}\\)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "This is the standard relation B(m, n) = Γ(m)Γ(n)/Γ(m + n).", autoGrade: true },
    { id: "math-integral-basic-q07", text: "Changing the order of integration in ∫₀² ∫₀ˣ f(x, y) dy dx gives", options: ["\\(\\int_0^2\\int_0^y f(x,y)\\,dx\\,dy\\)", "\\(\\int_0^2\\int_y^2 f(x,y)\\,dx\\,dy\\)", "\\(\\int_0^2\\int_0^2 f(x,y)\\,dx\\,dy\\)", "\\(\\int_0^2\\int_y^{2y} f(x,y)\\,dx\\,dy\\)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "The region is 0 ≤ y ≤ x, 0 ≤ x ≤ 2, equivalently 0 ≤ y ≤ 2 and y ≤ x ≤ 2.", autoGrade: true },
    { id: "math-integral-basic-q08", text: "Γ(1/2) =", options: ["1", "\\(\\sqrt{\\pi}\\)", "\\(\\pi\\)", "\\(\\frac{\\pi}{2}\\)"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "Γ(1/2) = √π.", autoGrade: true },
    { id: "math-integral-basic-q09", text: "If x = x(u, v) and y = y(u, v), then ∂(x, y)/∂(u, v) · ∂(u, v)/∂(x, y) =", options: ["0", "1", "−1", "uv"], answer: 1, marks: 1, difficulty: "BASIC", explanation: "This is the reciprocal property of Jacobians.", autoGrade: true },
    { id: "math-integral-basic-q10", text: "The value of ∭ dV over the region x, y, z ≥ 0, x + y + z ≤ 1 is", options: ["1", "\\(\\frac{1}{2}\\)", "\\(\\frac{1}{3}\\)", "\\(\\frac{1}{6}\\)"], answer: 3, marks: 1, difficulty: "BASIC", explanation: "By Dirichlet's integral with l = m = n = 1, the value is Γ(1)³/Γ(4) = 1/6.", autoGrade: true }
  ]
});
