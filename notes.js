/* Learn-tab notes. Written from the NCERT chapter structure, one chapter at a time.
   Only chapters present here show notes; the rest say so honestly. */
const NOTES = {
x12c1:{
 intro:"Solutions is the most numerical chapter in Class 12 chemistry. Almost every question is one of five concentration terms or one of four colligative properties, so the marks come from choosing the right formula and keeping the units straight.",
 objectives:["Convert between molarity, molality, mole fraction, mass percent and ppm","State and use Raoult's law for ideal and non-ideal solutions","Calculate boiling point elevation, freezing point depression and osmotic pressure","Use the van't Hoff factor for electrolytes and explain abnormal molar mass"],
 formulas:["Molarity M = moles of solute / volume of solution in L","Molality m = moles of solute / mass of solvent in kg","Mole fraction x(A) = n(A) / (n(A) + n(B))","Mass % = mass of solute / mass of solution x 100","ppm = mass of solute / mass of solution x 10^6","p = x(solvent) x p0(solvent)","(p0 - p)/p0 = x(solute)","dTb = i Kb m","dTf = i Kf m","pi = i C R T","p = Kh x"],
 sections:[
  {h:"Concentration terms",p:["Molarity uses litres of solution; molality uses kilograms of solvent. They are not interchangeable, and a question that gives density is usually asking you to go from one to the other.","Dilution changes molarity and leaves the moles of solute untouched, so M1V1 = M2V2 works for dilution only, never for a reaction."],
   f:["M = n / V(L)","m = n / kg solvent","M1 V1 = M2 V2 (dilution)"]},
  {h:"Raoult's law and ideal solutions",p:["For a solution of two volatile liquids the partial pressure of each is its mole fraction times its pure vapour pressure, and the total is the sum.","An ideal solution follows the law exactly, has zero enthalpy of mixing and no volume change. Positive deviation means A-B forces are weaker than A-A and B-B, so the total pressure is higher than predicted; negative deviation is the reverse."],
   list:["Positive deviation: ethanol and acetone, and the mixture is endothermic","Negative deviation: chloroform and acetone, and the mixture is exothermic","Azeotropes boil at constant composition and cannot be separated by distillation"]},
  {h:"Colligative properties",p:["All four depend on the number of particles, not their identity. Relative lowering of vapour pressure, boiling point elevation, freezing point depression and osmotic pressure all scale with the mole fraction or molality of particles.","Osmotic pressure is the practical one for polymers, because it is measurable at low concentration where the other three are too small to read."],
   f:["(p0 - p)/p0 = x(solute)","dTb = Kb m, Kb water = 0.512 K kg/mol","dTf = Kf m, Kf water = 1.86 K kg/mol","pi = C R T, R = 0.0821 L atm /(K mol)"]},
  {h:"van't Hoff factor",p:["An electrolyte dissociates, so one formula unit gives more than one particle and the measured effect is larger than expected. The factor i is the observed colligative effect divided by the calculated one.","For complete dissociation i equals the number of ions, so NaCl gives 2 and CaCl2 gives 3. Association, as in carboxylic acids in benzene, gives i less than 1.","The abnormal molar mass is the calculated molar mass divided by i, which is why acids in benzene appear heavy and salts in water appear light."],
   f:["i = observed colligative property / calculated colligative property","i = normal molar mass / observed molar mass","Use i in dTb, dTf and pi; do not put i into Raoult's law itself"]}
 ]},
x12c2:{
 intro:"Electrochemistry links electricity to chemical change. The chapter is half definitions and half numericals: conductance, molar conductivity, the Nernst equation and Faraday's laws.",
 objectives:["Distinguish conductance, conductivity and molar conductivity","Apply Kohlrausch's law to weak electrolytes","Use the Nernst equation for a cell and for an electrode","Calculate the emf of a cell from standard potentials","Explain batteries, fuel cells and corrosion"],
 formulas:["G = 1/R, conductivity k = G x cell constant","Molar conductivity Lm = k x 1000 / M (M in mol/L, k in S/cm)","Kohlrausch: Lm(weak) = Lm(strong) at infinite dilution, summed over ions","E(cell) = E0(cell) - (0.0591/n) log Q at 298 K","E0(cell) = E0(cathode) - E0(anode)","delta G = -n F E(cell), F = 96500 C/mol","m = Z I t, Z = M/(nF)"],
 sections:[
  {h:"Conductance and molar conductivity",p:["Conductance is the reciprocal of resistance and depends on the cell; conductivity is conductance per unit cell constant; molar conductivity is conductivity per mole of electrolyte in solution.","On dilution, conductivity falls because there are fewer ions per unit volume, while molar conductivity rises because ion-ion interference drops and weak electrolytes ionise further.","For strong electrolytes, molar conductivity rises linearly with the square root of concentration, and extrapolating to zero concentration gives the limiting value."],
   f:["k = G x (l/A)","Lm = 1000 k / M","For a weak electrolyte, degree of dissociation = Lm / Lm0"]},
  {h:"Nernst equation",p:["A cell potential is standard only at unit activity. The Nernst equation corrects for concentration, and at 298 K the constant 2.303 RT/F comes to 0.0591 V.","A positive cell potential means a spontaneous reaction and a negative Gibbs energy. As the cell discharges, the potential falls towards zero, which is the equilibrium point."],
   f:["E = E0 - (0.0591/n) log ([products]/[reactants])","At equilibrium E = 0 and log K = n E0 / 0.0591"]},
  {h:"Cells, batteries and corrosion",p:["A primary cell cannot be recharged; a secondary cell can, because its electrode reactions are reversible. In the lead accumulator both plates end up as lead sulphate on discharge, and the electrolyte density falls.","In a hydrogen-oxygen fuel cell the only product is water and the efficiency is far higher than a heat engine.","Rusting is an electrochemical process: iron acts as the anode, oxygen and water are reduced at the cathode, and the rust forms away from the metal surface."],
   list:["Primary: dry cell, Leclanche","Secondary: lead accumulator, nickel-cadmium","Corrosion prevention: galvanising, painting, sacrificial anode"]}
 ]},
x12p1:{
 intro:"Electric Charges and Fields builds the language for the whole of electrostatics: the field, the flux and Gauss's law. Most board questions are either a Coulomb's law numerical or a Gauss's law application to a symmetric body.",
 objectives:["Apply Coulomb's law with superposition for several charges","Sketch field lines and explain why they never cross","Compute the field and torque for a dipole","Use Gauss's law for a sphere, a line charge and a plane sheet"],
 formulas:["F = k q1 q2 / r^2, k = 9 x 10^9 N m2/C2","E = F/q0, E = k q / r^2","p = q x 2a","tau = p E sin(theta)","Flux = E A cos(theta)","Gauss: flux = q(enclosed)/epsilon0","E inside a conductor = 0"],
 sections:[
  {h:"Charge and Coulomb's law",p:["Charge is quantised in multiples of e and conserved. Coulomb's law gives the force between two point charges, and for more than two charges the forces add as vectors.","The force is independent of the presence of other charges, which is what makes superposition work."],
   f:["F = (1/4 pi epsilon0) q1 q2 / r^2","1/4 pi epsilon0 = 9 x 10^9 N m2 / C2"]},
  {h:"Electric field and field lines",p:["The field at a point is the force per unit positive charge. Field lines start on positive charge and end on negative charge, never cross, and their density shows the strength.","Inside a conductor in electrostatic equilibrium the field is zero, and any excess charge sits on the surface."],
   f:["E = k q / r^2 (point charge)","Flux through a closed surface = q/epsilon0"]},
  {h:"Dipole",p:["A dipole is a pair of equal and opposite charges separated by a small distance. In a uniform field it feels no net force but a torque that tries to align it with the field.","The axial field of a short dipole falls as 1/r^3, faster than the 1/r^2 of a point charge."],
   f:["p = q (2a)","E(axial) = 2kp/r^3","U = -pE cos(theta)"]},
  {h:"Gauss's law applications",p:["Gauss's law turns a hard integral into a multiplication when the charge distribution is symmetric. Choose a surface on which the field is constant and parallel to the area vector."],
   list:["Sphere: outside behaves like a point charge at the centre; inside E = 0 for a shell","Line charge: E = lambda / (2 pi epsilon0 r)","Infinite plane sheet: E = sigma / (2 epsilon0), independent of distance","Two parallel sheets: field between them is sigma/epsilon0"]}
 ]},
x12p3:{
 intro:"Current Electricity is the most predictable scoring chapter in physics: Ohm's law, series and parallel combinations, Kirchhoff's rules and the meter bridge. Nearly every numerical is solved with two equations.",
 objectives:["Relate current, drift velocity and relaxation time","Use resistivity and its temperature dependence","Handle cells with internal resistance","Apply Kirchhoff's rules and the Wheatstone bridge condition"],
 formulas:["I = n A e v(d)","V = I R, R = rho l / A","rho(T) = rho0 (1 + alpha dT)","V = E - I r","Kirchhoff: sum of currents at a junction = 0, sum of pd round a loop = 0","Wheatstone balance: P/Q = R/S","Power P = V I = I^2 R = V^2/R"],
 sections:[
  {h:"Current and drift velocity",p:["Current is the rate of flow of charge. The electrons themselves drift very slowly, of the order of 10^-4 m/s, while the electric field travels through the wire at nearly the speed of light.","Drift velocity is proportional to the applied field and to the relaxation time, which is why resistance rises when temperature scatters the electrons more often."],
   f:["I = n A e v(d)","v(d) = e E tau / m"]},
  {h:"Resistance, resistivity and temperature",p:["Resistance depends on the material and the shape; resistivity depends on the material only. Stretching a wire changes both length and area, so resistance goes as the square of the length when the volume is fixed.","Metals have positive temperature coefficients; semiconductors and electrolytes have negative ones."],
   f:["R = rho l / A","Stretched wire: R' = R (l'/l)^2"]},
  {h:"Cells and Kirchhoff",p:["A real cell has internal resistance, so its terminal voltage is less than its emf and falls further as more current is drawn.","Kirchhoff's junction rule is conservation of charge; the loop rule is conservation of energy. Between them they solve any network."],
   f:["I = E / (R + r)","Terminal V = E - I r","Wheatstone: P/Q = R/S"]},
  {h:"Measuring instruments",p:["A potentiometer measures emf without drawing current, which is why it is more accurate than a voltmeter. The meter bridge is a practical Wheatstone bridge and finds an unknown resistance from a balance length."],
   f:["Potentiometer: E1/E2 = l1/l2","Meter bridge: R/S = l/(100 - l)"]}
 ]}
};
Object.assign(NOTES,{
x12m1:{
 intro:"Relations and Functions is where Class 12 maths starts, and it is mostly definitions with a few counting questions. The marks come from checking whether a relation is reflexive, symmetric and transitive, and from counting functions and relations.",
 objectives:["Identify reflexive, symmetric and transitive relations","Decide whether a function is one-one, onto or bijective","Compose functions and find an inverse","Count relations, functions and one-one functions on finite sets"],
 formulas:["Number of relations on a set of n elements = 2^(n^2)","Number of functions from a set of m to a set of n = n^m","Number of one-one functions from m to n (n>=m) = n!/(n-m)!","(f o g)(x) = f(g(x))","f is invertible if it is one-one and onto"],
 sections:[
  {h:"Types of relations",p:["A relation on a set is reflexive if every element is related to itself, symmetric if (a,b) always brings (b,a), and transitive if (a,b) and (b,c) bring (a,c). An equivalence relation has all three.","Most board questions give a small set and a list of pairs, then ask which property fails. Test reflexivity first because it is quickest to see."],
   list:["Empty relation: nothing is related, and it is not reflexive unless the set is empty","Universal relation: everything is related to everything, and it is an equivalence relation","A relation is a subset of A x A, so the largest possible has n^2 pairs"]},
  {h:"Counting",p:["Counting questions come straight from two ideas: a relation is any subset of the Cartesian product, and a function is a choice of image for each element of the domain.","One-one functions need distinct images, so the count is a falling factorial and is zero when the codomain is smaller than the domain."],
   f:["Relations = 2^(n^2)","Functions = n^m","One-one = n(n-1)(n-2)... taken m times"]},
  {h:"Composition and inverse",p:["Composition is not commutative, so f o g and g o f are usually different, though both are defined when the sets allow it.","A function has an inverse only when it is one-one and onto. To find it, write y = f(x), solve for x, then swap the names."],
   f:["(f o g)(x) = f(g(x))","f inverse exists only for a bijection","(f o f inverse)(x) = x"]}
 ]},
x12m3:{
 intro:"Matrices is short and mechanical: order, addition, multiplication, transpose, symmetric and skew-symmetric, and the inverse by elementary operations. Marks come from doing the arithmetic without a slip.",
 objectives:["Find the order of a product and decide when a product is defined","Multiply matrices correctly","Use transpose properties, including symmetric and skew-symmetric","Find an inverse using elementary row operations"],
 formulas:["(AB) transpose = B transpose x A transpose","A is symmetric if A = A transpose, skew if A = -A transpose","Every square matrix = symmetric part + skew-symmetric part","For a 2x2 matrix, inverse = (1/det) x adjoint"],
 sections:[
  {h:"Order and multiplication",p:["A matrix of order m x n has mn elements. Two matrices can be multiplied only when the number of columns of the first equals the number of rows of the second, and the product takes the outer order.","Matrix multiplication is associative and distributive but not commutative, and AB = 0 does not imply A = 0 or B = 0."],
   f:["A(m x n) x B(n x p) gives a matrix of order m x p","(AB) transpose = B transpose A transpose"]},
  {h:"Symmetric and skew-symmetric",p:["A symmetric matrix equals its transpose; a skew-symmetric matrix equals the negative of its transpose, which forces every diagonal entry to be zero.","Any square matrix splits into a symmetric part and a skew-symmetric part, and that decomposition is unique."],
   f:["A = (A + A')/2 + (A - A')/2"]},
  {h:"Inverse",p:["The inverse exists only when the determinant is not zero. The elementary row operation method is the one to use in the board, because the adjoint method gets messy beyond 2x2.","For a product, the inverse reverses the order: (AB) inverse = B inverse A inverse."],
   f:["A inverse = adj A / |A|","(AB)^-1 = B^-1 A^-1"]}
 ]},
x12m5:{
 intro:"Continuity and Differentiability is the gateway to the whole calculus paper. If you can differentiate fluently, Application of Derivatives and Integrals both become easier.",
 objectives:["Test continuity at a point using one-sided limits","Test differentiability and relate it to continuity","Differentiate composite, implicit and inverse trigonometric functions","Use Rolle's and Lagrange's mean value theorems"],
 formulas:["f is continuous at a if limit from left = limit from right = f(a)","f is differentiable at a if left and right derivatives agree","d/dx (sin x) = cos x, d/dx (cos x) = -sin x","d/dx (tan inverse x) = 1/(1+x^2)","d/dx (log x) = 1/x"],
 sections:[
  {h:"Continuity",p:["A function is continuous at a point when the limit exists and equals the value. Every polynomial, sine, cosine and exponential is continuous everywhere; the interesting cases are piecewise functions and absolute values.","At a point where the definition changes, evaluate both one-sided limits and compare them with the value at the point."]},
  {h:"Differentiability",p:["Differentiability requires the left and right derivatives to exist and agree. Differentiable implies continuous, but continuous does not imply differentiable: the standard counterexample is the modulus function at zero.","A function can also fail to be differentiable where the tangent is vertical, as with the cube root at zero."],
   f:["|x| is continuous at 0 but not differentiable there","d/dx |x| = 1 for x>0 and -1 for x<0"]},
  {h:"Rules you must have at your fingertips",p:["Chain rule, product rule, quotient rule, implicit differentiation and logarithmic differentiation cover almost every question in the paper. Logarithmic differentiation is the fast route when the function is a power tower or a long product."],
   list:["Chain rule: dy/dx = dy/du x du/dx","Logarithmic: take log both sides first, then differentiate","Implicit: differentiate both sides with respect to x and collect dy/dx","Parametric: dy/dx = (dy/dt)/(dx/dt)"]},
  {h:"Mean value theorems",p:["Rolle's theorem needs continuity on the closed interval, differentiability on the open interval and equal values at the ends; then the derivative vanishes somewhere inside.","Lagrange's theorem drops the equal-end-values condition and says the derivative equals the average rate of change somewhere inside."],
   f:["Rolle: f'(c) = 0 for some c in (a,b)","Lagrange: f'(c) = (f(b) - f(a))/(b - a)"]}
 ]},
x12p2:{
 intro:"Potential and Capacitance is the second electrostatics chapter and it is more numerical than the first. Expect potential energy, capacitor combinations and the effect of a dielectric.",
 objectives:["Compute potential and potential energy for point charges and dipoles","Relate field and potential, and sketch equipotentials","Find the capacitance of series and parallel combinations","Use the energy stored and the effect of a dielectric"],
 formulas:["V = k q / r","V = W/q0, E = -dV/dr","U = k q1 q2 / r","C = epsilon0 A / d, with dielectric C = K epsilon0 A / d","Series: 1/C = 1/C1 + 1/C2","Parallel: C = C1 + C2","U = 1/2 C V^2 = Q^2/(2C)"],
 sections:[
  {h:"Potential and potential energy",p:["Potential is work per unit charge and is a scalar, so potentials add as numbers rather than vectors. That is what makes it easier to use than the field for several charges.","Potential energy of a pair of charges is positive for like charges and negative for unlike ones; the zero is taken at infinite separation."],
   f:["V = kq/r","U = k q1 q2 / r","V at a point due to several charges = sum of kq/r"]},
  {h:"Equipotential surfaces",p:["On an equipotential surface the potential is the same everywhere, so no work is done moving a charge along it. Field lines are always perpendicular to equipotentials.","Equipotentials are closer together where the field is stronger, which is the quickest way to sketch them."]},
  {h:"Capacitors",p:["A capacitor stores charge; its capacitance depends only on geometry and the medium. Inserting a dielectric multiplies the capacitance by K and reduces the field for the same charge.","In series the charge is the same on each capacitor; in parallel the potential difference is the same. That single fact decides which formula to use."],
   f:["Q = C V","Series: V = V1 + V2, same Q","Parallel: Q = Q1 + Q2, same V","Energy density = 1/2 epsilon0 E^2"]}
 ]}
});
Object.assign(NOTES,{
x12p4:{
 intro:"Moving Charges and Magnetism is where the right-hand rule and the formula list do most of the work. Every numerical is either a force on a moving charge, a field from a wire, or a cyclotron and galvanometer question.",
 objectives:["Use F = qvB and F = BIL with direction","Find the field of a straight wire, a loop and a solenoid","Explain the motion of a charge in a magnetic field","Convert a galvanometer into an ammeter or a voltmeter"],
 formulas:["F = q v B sin(theta)","F = B I L sin(theta)","r = m v / (q B), T = 2 pi m /(q B)","B = mu0 I /(2 pi r) for a long wire","B = mu0 N I /(2R) at the centre of a coil","B = mu0 n I inside a solenoid","Torque on a loop: tau = N I A B sin(theta)"],
 sections:[
  {h:"Force on a charge",p:["A charge at rest in a magnetic field feels nothing; the force appears only when it moves, and it is always perpendicular to both the velocity and the field. That is why the work done is zero and the speed never changes.","The path is a circle when the velocity is perpendicular to the field, a helix when it has a component along the field, and a straight line when it moves exactly along the field."],
   f:["F = q v B sin(theta)","r = mv/(qB)","T = 2 pi m/(qB), independent of speed"]},
  {h:"Fields from currents",p:["The Biot-Savart law gives the field of any current element, and Ampere's law gives it faster for symmetric arrangements. A long straight wire falls off as 1/r; a solenoid gives a nearly uniform field inside and almost nothing outside."],
   f:["B = mu0 I/(2 pi r)","B = mu0 n I (solenoid)","Two parallel wires: F/L = mu0 I1 I2 /(2 pi d)"]},
  {h:"Instruments",p:["A moving coil galvanometer deflects in proportion to the current, which is why it can be scaled into an ammeter with a small shunt in parallel or a voltmeter with a large resistance in series.","A cyclotron is limited by relativistic mass increase, which is why it cannot push protons to arbitrary energy."],
   f:["Ammeter: shunt S = I(g) G /(I - I(g))","Voltmeter: series R = V/I(g) - G"]}
 ]},
x12p6:{
 intro:"Electromagnetic Induction is one law and one sign convention. Faraday gives the size of the induced emf, Lenz gives its direction, and almost every question is an application of those two.",
 objectives:["Use Faraday's law for a changing flux","Apply Lenz's law to decide the direction of the current","Compute self and mutual inductance","Explain eddy currents and how they are reduced"],
 formulas:["e = -N d(phi)/dt","phi = B A cos(theta)","e = B l v for a rod moving in a field","e = -L di/dt (self induced)","e = -M di/dt (mutual induced)","Energy stored in an inductor = 1/2 L i^2"],
 sections:[
  {h:"Flux and Faraday's law",p:["Flux is the field passing through an area. It changes when the field changes, when the area changes, or when the coil turns, and any of those produces an emf.","The emf depends on the rate of change, not on the flux itself, which is the single most common mistake in this chapter."],
   f:["phi = B A cos(theta)","e = -N d(phi)/dt"]},
  {h:"Lenz's law",p:["The induced current always opposes the change that produced it. Push a magnet into a coil and the coil repels it; pull it out and the coil attracts it.","Lenz's law is conservation of energy in disguise: if the current helped the change, you would get energy for nothing."]},
  {h:"Inductance",p:["Self inductance is a coil's opposition to a change in its own current; mutual inductance is the flux linkage between two coils. Both depend only on geometry and the core, never on the current.","Eddy currents are induced in bulk metal; laminating the core or using ferrite cuts the loops and reduces the loss."],
   f:["L = N phi / i","M = mu0 N1 N2 A / l for a solenoid pair"]}
 ]},
x12p9:{
 intro:"Ray Optics is the longest chapter in the physics paper and the most predictable. Mirror and lens formulas, refraction at a surface, the prism, and the optical instruments.",
 objectives:["Use the mirror and lens formulas with correct signs","Find the refractive index and apply Snell's law","Handle total internal reflection and the critical angle","Draw the prism and the compound microscope and telescope"],
 formulas:["1/v + 1/u = 1/f (mirror)","1/v - 1/u = 1/f (lens)","m = -v/u (mirror), m = v/u (lens)","n1 sin i = n2 sin r","sin c = 1/n","Lens maker: 1/f = (n-1)(1/R1 - 1/R2)","Prism: A + delta = i + e, n = sin((A+dm)/2)/sin(A/2)","Power P = 1/f (metres), in dioptre"],
 sections:[
  {h:"Sign convention",p:["Measure everything from the pole or the optical centre, positive in the direction of the incident light. Distances measured against the light are negative.","Getting the signs right is worth more marks than any trick, because a wrong sign changes a real image into a virtual one."],
   f:["Mirror: 1/v + 1/u = 1/f, f = R/2","Lens: 1/v - 1/u = 1/f"]},
  {h:"Refraction",p:["Light bends towards the normal going into a denser medium and away from it going into a rarer one. The refractive index is the ratio of the speeds, and it also sets the critical angle.","Total internal reflection needs light going from denser to rarer and an angle beyond the critical angle; it is what makes optical fibres and mirages work."],
   f:["n = c/v","sin c = 1/n","Apparent depth = real depth / n"]},
  {h:"Prism and instruments",p:["A prism separates colours because the refractive index depends on wavelength, so each colour deviates differently. At minimum deviation the ray passes symmetrically through the prism.","A microscope magnifies a near object; a telescope brings a distant one closer. Both use two lenses, and the magnifying power is the ratio of the angles subtended."],
   f:["n = sin((A + dm)/2) / sin(A/2)","Microscope M = (v0/u0)(1 + D/fe)","Telescope M = fo/fe"]}
 ]},
x12c3:{
 intro:"Chemical Kinetics is the chapter of rate laws and orders. Half-life, the Arrhenius equation and the difference between order and molecularity are the marks.",
 objectives:["Distinguish rate of reaction from rate constant","Determine order from data and use integrated rate laws","Use the half-life of a first-order reaction","Apply the Arrhenius equation"],
 formulas:["Rate = k [A]^x [B]^y","Zero order: [A] = [A]0 - kt, t(1/2) = [A]0/(2k)","First order: k = (2.303/t) log([A]0/[A]), t(1/2) = 0.693/k","Second order: 1/[A] = 1/[A]0 + kt","Arrhenius: k = A e^(-Ea/RT), log(k2/k1) = (Ea/2.303R)(1/T1 - 1/T2)"],
 sections:[
  {h:"Rate, order and molecularity",p:["Rate is the change in concentration per unit time and always positive. Order is the sum of the powers in the experimentally determined rate law, and it can be zero or fractional.","Molecularity belongs to an elementary step and is always a small whole number. Order and molecularity agree only for a single-step reaction."],
   f:["Rate = k[A]^x[B]^y, order = x + y"]},
  {h:"Integrated rate laws",p:["A first-order reaction has a constant half-life, which is the quickest test for first order in an exam question: if the half-life stays the same as concentration falls, it is first order.","A plot of log[A] against time is a straight line for first order; a plot of [A] against time is straight for zero order."],
   f:["First order: k = (2.303/t) log([A]0/[A])","t(1/2) = 0.693/k"]},
  {h:"Temperature and catalyst",p:["Raising the temperature increases the fraction of molecules with energy above the activation energy, which is why rates roughly double for a ten-degree rise.","A catalyst lowers the activation energy without changing the enthalpy change or the equilibrium constant."],
   f:["log(k2/k1) = (Ea/2.303R)(1/T1 - 1/T2)","Ea from a plot of log k against 1/T"]}
 ]}
});
(function(){
 const put=(id,re,patch)=>{const n=NOTES[id];if(!n)return;const s=(n.sections||[]).find(x=>re.test(x.h));if(s)Object.assign(s,patch);};
 put('x12p1',/dipole|field/i,{
  deriv:["Take a dipole of charges +q and -q separated by 2a, and a point P on the axial line at distance r from the centre.",
         "Field due to +q: E+ = kq/(r-a)^2, pointing away from the dipole.",
         "Field due to -q: E- = kq/(r+a)^2, pointing towards the dipole.",
         "Both act along the same line, so subtract: E = kq[1/(r-a)^2 - 1/(r+a)^2].",
         "Combine over a common denominator: E = kq[(r+a)^2-(r-a)^2]/(r^2-a^2)^2 = kq(4ra)/(r^2-a^2)^2.",
         "Put p = q(2a): E = 2kpr/(r^2-a^2)^2.",
         "For r much greater than a, drop a^2: E = 2kp/r^3, directed along p."],
  ex:{q:"A short dipole has moment 2e-6 C m. Find the field on its axial line at 0.1 m from the centre.",
      steps:["Use E = 2kp/r^3 with k = 9e9 N m^2 C^-2.",
             "E = 2 x 9e9 x 2e-6 / (0.1)^3",
             "Numerator: 2 x 9e9 x 2e-6 = 3.6e4.",
             "Denominator: (0.1)^3 = 1e-3.",
             "E = 3.6e4 / 1e-3 = 3.6e7."],
      ans:"3.6 x 10^7 N/C along the dipole moment, from -q towards +q."}});
 put('x12p3',/drift|ohm|current/i,{
  deriv:["Take a conductor of length L and area A carrying current I, with n free electrons per unit volume.",
         "In time t, the electrons in a length v_d t cross a section, so the charge crossing is q = n A v_d t e.",
         "Current: I = q/t = n A e v_d.",
         "Field inside the wire is E = V/L, and the force on an electron is eE, so drift velocity v_d = eE tau/m.",
         "Substitute: I = nAe(eE tau/m) = (n e^2 tau/m) A E.",
         "Compare with I = (A/rho) E: 1/rho = n e^2 tau/m, so rho = m/(n e^2 tau)."],
  ex:{q:"A copper wire 2 m long has resistivity 1.7e-8 ohm m and area 1e-6 m^2. Find its resistance and the p.d. across it at 5 A.",
      steps:["R = rho L / A = (1.7e-8 x 2) / 1e-6",
             "Numerator: 3.4e-8.",
             "R = 3.4e-8 / 1e-6 = 3.4e-2 ohm.",
             "V = I R = 5 x 3.4e-2 = 0.17."],
      ans:"R = 3.4 x 10^-2 ohm (0.034 ohm) and V = 0.17 V."}});
})();
Object.assign(NOTES,{
x12p5:{
 intro:"Magnetism and Matter takes the bar magnet as the model and explains it with moving charges. It is short, but the definitions of susceptibility, permeability and the three magnetic materials are asked every year.",
 objectives:["Treat a bar magnet as an equivalent solenoid","Find torque and potential energy of a dipole in a field","State Gauss's law for magnetism","Compare dia, para and ferromagnetic materials"],
 formulas:["tau = M B sin(theta)","U = -M B cos(theta)","B(axial) = mu0 2M /(4 pi r^3)","B(equatorial) = mu0 M /(4 pi r^3)","T = 2 pi sqrt(I/(M B)) for a vibrating magnet","chi = M/H, mu_r = 1 + chi","B = mu0 (H + M)"],
 sections:[
  {h:"Bar magnet as a solenoid",p:["A bar magnet behaves exactly like a short solenoid carrying a current: the field lines, the axial field and the equatorial field all match. That is the link between magnetism of matter and moving charges.","Gauss's law for magnetism says the total flux through any closed surface is zero, because there are no magnetic monopoles. Field lines therefore form closed loops, unlike electric field lines which start and end on charges."],
   deriv:["Take a circular loop of radius a carrying current I. On its axis at distance r, dB = mu0 I a^2 / [2(a^2+r^2)^(3/2)].",
          "For a short solenoid, integrate over its length with n turns per metre and moment per unit length m = n I A.",
          "For r much greater than the magnet length, every element is at nearly the same distance r and the integral reduces to B = mu0 2M/(4 pi r^3).",
          "On the equatorial line the components along the axis cancel, leaving B = mu0 M/(4 pi r^3), half the axial value and opposite in direction."]},
  {h:"Dipole in a field",p:["A magnet in a uniform field feels a torque but no net force, so it turns rather than translates. The torque is largest at 90 degrees to the field and zero when aligned.","The potential energy is lowest when the moment is parallel to the field and highest when antiparallel, which is why a compass settles north."],
   f:["tau = MB sin(theta)","W = MB(cos(theta1) - cos(theta2))","U = -MB cos(theta)"],
   ex:{q:"A magnet of moment 0.5 A m^2 sits in a field of 0.2 T. Find the torque at 30 degrees and the work needed to turn it from 0 to 60 degrees.",
       steps:["tau = MB sin(theta) = 0.5 x 0.2 x sin 30 = 0.5 x 0.2 x 0.5",
              "tau = 0.05.",
              "W = MB(cos 0 - cos 60) = 0.1 x (1 - 0.5)",
              "W = 0.1 x 0.5 = 0.05."],
       ans:"tau = 5 x 10^-2 N m and W = 5 x 10^-2 J."}},
  {h:"Magnetic materials",p:["Diamagnetic materials have chi slightly negative and are pushed out of a field; paramagnetic ones have small positive chi and are pulled in weakly; ferromagnetic ones have large positive chi and keep their alignment after the field is removed.","In a ferromagnet the domains line up; heating past the Curie point destroys the order and the material becomes paramagnetic. The hysteresis loop area is the energy lost per cycle, which is why transformer cores use soft iron with a thin loop."],
   list:["Dia: bismuth, copper, water; chi about -1e-5","Para: aluminium, sodium, oxygen; chi about +1e-4","Ferro: iron, cobalt, nickel; chi up to 1e3 and above"]}
 ]},
x12p7:{
 intro:"Alternating Current is phasors plus three formulas: impedance, resonance and power factor. Once the phasor picture is clear the chapter is quick.",
 objectives:["Use rms and peak values correctly","Draw the phasor diagram for a series LCR circuit","Find the resonant frequency and the Q factor","Compute average power and the power factor","Explain a transformer and its losses"],
 formulas:["I(rms) = I0/sqrt2, V(rms) = V0/sqrt2","X(L) = omega L, X(C) = 1/(omega C)","Z = sqrt(R^2 + (X(L)-X(C))^2)","tan(phi) = (X(L)-X(C))/R","Resonance: omega0 = 1/sqrt(LC), f0 = 1/(2 pi sqrt(LC))","P(avg) = V(rms) I(rms) cos(phi)","Transformer: Vs/Vp = Ns/Np = Ip/Is"],
 sections:[
  {h:"rms values",p:["An alternating current spends as much time negative as positive, so its plain average is zero. The rms value is the equivalent steady current that would produce the same heating, and that is what meters and ratings mean.","Mains at 220 V is an rms value; the peak is 311 V, which is why insulation is rated well above the quoted number."],
   deriv:["Take i = I0 sin(omega t) over one full cycle of period T.",
          "Mean square: <i^2> = I0^2 <sin^2(omega t)> = I0^2/2, because the average of sin^2 over a full cycle is 1/2.",
          "rms current: I(rms) = sqrt(<i^2>) = I0/sqrt2 = 0.707 I0.",
          "The same factor applies to voltage: V(rms) = V0/sqrt2."]},
  {h:"Series LCR and resonance",p:["In series, the current is common and the voltages add as phasors: V(R) along the current, V(L) leading by 90 degrees, V(C) lagging by 90 degrees. V(L) and V(C) partly cancel, which gives the impedance formula.","At resonance X(L) = X(C), the impedance falls to R alone, the current is maximum and the circuit is purely resistive. A high Q factor means a sharp resonance, which is what a tuning circuit needs."],
   f:["Z = sqrt(R^2 + (X(L)-X(C))^2)","I(rms) = V(rms)/Z","f0 = 1/(2 pi sqrt(LC))","Q = (1/R) sqrt(L/C)","At resonance V(L) and V(C) can each far exceed the supply voltage"],
   ex:{q:"A series LCR circuit has R = 40 ohm, X(L) = 60 ohm and X(C) = 30 ohm across a 200 V rms supply. Find the current, the power factor and the power used.",
       steps:["Z = sqrt(40^2 + (60-30)^2) = sqrt(1600 + 900)",
              "Z = sqrt(2500) = 50 ohm.",
              "I(rms) = V/Z = 200/50 = 4 A.",
              "cos(phi) = R/Z = 40/50 = 0.8.",
              "P = V I cos(phi) = 200 x 4 x 0.8 = 640 W.",
              "Check: I^2 R = 16 x 40 = 640 W, so the answer is consistent."],
       ans:"I = 4 A, power factor 0.8 lagging, P = 640 W."}},
  {h:"Power and transformers",p:["Only the resistance dissipates power; an ideal inductor and capacitor store and return energy each half cycle. That is why the average power carries the factor cos(phi).","A transformer changes voltage at the cost of current, keeping V I roughly constant. Losses come from copper heating, eddy currents, hysteresis and flux leakage, and a step-up transformer does not increase power."],
   f:["P = V(rms) I(rms) cos(phi)","Wattless current when phi = 90 degrees","Efficiency = output power / input power"]}
 ]},
x12p8:{
 intro:"Electromagnetic Waves is a short chapter with a few reliable marks: displacement current, the speed relation, the transverse nature and the spectrum order.",
 objectives:["Explain displacement current and why Maxwell needed it","Derive the speed of light from mu0 and eps0","Relate E0 and B0 and compute intensity","Place the spectrum in order with uses"],
 formulas:["c = 1/sqrt(mu0 eps0)","E0/B0 = c","I = (1/2) eps0 c E0^2","Energy density u = eps0 E^2 (average, half of the peak value)","p = U/c for radiation pressure"],
 sections:[
  {h:"Displacement current",p:["A capacitor blocks steady current, yet current appears to flow while it charges. Maxwell closed the gap by saying a changing electric field acts as a current, the displacement current, with the same magnetic effect.","Adding it to Ampere's law makes the equations consistent and predicts that a changing field should generate a field, which is the seed of an electromagnetic wave."],
   f:["I(d) = eps0 d(phi_E)/dt"]},
  {h:"The wave and its speed",p:["E and B oscillate in phase, perpendicular to each other and to the direction of travel. The wave carries energy and momentum but no charge, so it needs no medium.","Putting the measured values of mu0 and eps0 into the speed relation gives 3 x 10^8 m/s, which matched the measured speed of light and showed that light is an electromagnetic wave."],
   deriv:["Maxwell's equations in free space give d^2E/dx^2 = mu0 eps0 d^2E/dt^2.",
          "Compare with the standard wave equation d^2E/dx^2 = (1/v^2) d^2E/dt^2.",
          "Therefore 1/v^2 = mu0 eps0, so v = 1/sqrt(mu0 eps0).",
          "With mu0 = 4 pi x 1e-7 and eps0 = 8.854e-12, v = 3 x 10^8 m/s."],
   ex:{q:"An electromagnetic wave in vacuum has E0 = 30 V/m. Find B0 and the intensity.",
       steps:["B0 = E0/c = 30 / (3e8)",
              "B0 = 1e-7 T.",
              "I = (1/2) eps0 c E0^2 = 0.5 x 8.854e-12 x 3e8 x 900",
              "eps0 c = 8.854e-12 x 3e8 = 2.656e-3",
              "I = 0.5 x 2.656e-3 x 900 = 1.195."],
       ans:"B0 = 1.0 x 10^-7 T and I = 1.2 W/m^2 (about)."}},
  {h:"Spectrum",p:["Order from long to short wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Visible runs from about 700 nm red to 400 nm violet.","Uses follow the order: radio for communication, microwave for radar and ovens, infrared for remotes and heating, ultraviolet for sterilising, X-rays for imaging, gamma for cancer therapy."]}
 ]}
});
(function(){
 const put=(id,re,patch)=>{const n=NOTES[id];if(!n)return;const s=(n.sections||[]).find(x=>re.test(x.h));if(s)Object.assign(s,patch);};
 put('x12p2',/capacit|parallel/i,{
  deriv:["Take two parallel plates of area A separated by d, charged with +Q and -Q, so the surface charge density is sigma = Q/A.",
         "The field between the plates due to one plate is sigma/(2 eps0); the two plates add, giving E = sigma/eps0 between them and zero outside.",
         "The potential difference is V = E d = (sigma d)/eps0 = Q d/(A eps0).",
         "Capacitance is C = Q/V, so C = eps0 A/d.",
         "With a dielectric of constant K filling the gap, the field falls by K, so C = K eps0 A/d."],
  ex:{q:"A parallel plate capacitor has plates of area 0.02 m^2 held 1 mm apart in air. Find its capacitance.",
      steps:["C = eps0 A/d with eps0 = 8.854e-12 F/m.",
             "C = 8.854e-12 x 0.02 / 1e-3",
             "Numerator: 1.771e-13.",
             "C = 1.771e-13 / 1e-3 = 1.77e-10."],
      ans:"C = 1.77 x 10^-10 F, that is about 177 pF."}});
 put('x12p9',/sign|lens|mirror/i,{
  deriv:["Refraction at the first surface of a thin lens of radius R1: n2/v1 - n1/u = (n2-n1)/R1.",
         "At the second surface, the image from the first acts as the object: n1/v - n2/v1 = (n1-n2)/R2.",
         "Add the two equations; v1 cancels and the n2 terms combine.",
         "For a thin lens in air, n1 = 1 and n2 = n, giving 1/v - 1/u = (n-1)(1/R1 - 1/R2) = 1/f.",
         "Setting u = infinity gives v = f, which is how the focal length is defined."],
  ex:{q:"An object is 30 cm from a convex lens of focal length 20 cm. Find the image position and magnification.",
      steps:["Sign convention: u = -30 cm, f = +20 cm.",
             "1/v - 1/u = 1/f gives 1/v = 1/f + 1/u = 1/20 - 1/30.",
             "1/v = (3 - 2)/60 = 1/60.",
             "v = +60 cm, so the image is real and on the far side.",
             "m = v/u = 60/(-30) = -2."],
      ans:"Image at 60 cm on the other side, real, inverted and twice the size."}});
})();
Object.assign(NOTES,{
x12p10:{
 intro:"Wave Optics answers the questions ray optics cannot: why light bends round edges, why two slits make fringes, and why some light passes through crossed filters. Two derivations carry the chapter, fringe width and the single-slit minima.",
 objectives:["State Huygens' principle and use it for reflection and refraction","Derive and use the fringe width of Young's experiment","Explain single-slit diffraction and the width of the central maximum","Explain polarisation and Brewster's law"],
 formulas:["Path difference = d sin(theta)","Bright: d sin(theta) = n lambda","Dark: d sin(theta) = (2n-1) lambda/2","Fringe width beta = lambda D / d","Single slit minima: a sin(theta) = n lambda","Brewster: tan(theta_p) = n","Malus: I = I0 cos^2(theta)"],
 sections:[
  {h:"Huygens' principle",p:["Every point on a wavefront acts as a source of secondary wavelets, and the new wavefront is their envelope. It explains why light travels in straight lines in a uniform medium and how it bends at a surface.","Reflection and refraction both follow from it in a few lines, and the refraction proof gives Snell's law with n = v1/v2, which is the inverse of what ray optics alone would suggest."]},
  {h:"Young's double slit",p:["Two coherent sources a distance d apart produce a pattern of bright and dark bands on a screen at distance D. Bright bands come from a path difference of a whole number of wavelengths.","Because the fringe width is the same for every order, the pattern is evenly spaced, which is what makes it measurable and why it was the first proof that light is a wave."],
   deriv:["Take a point P on the screen at distance y from the centre, with D much greater than d and y.",
          "The path difference between the two rays is about d sin(theta), and for small angles sin(theta) is about y/D, so the path difference is d y/D.",
          "Bright fringe: d y/D = n lambda, so y(n) = n lambda D/d.",
          "The next bright fringe is at (n+1) lambda D/d, so the spacing is beta = lambda D/d.",
          "Dark fringes fall halfway between, at (2n-1) lambda D/(2d)."],
   ex:{q:"In Young's experiment the slits are 0.2 mm apart and the screen is 1.5 m away. Light of 600 nm is used. Find the fringe width.",
       steps:["beta = lambda D / d",
              "beta = (600e-9 x 1.5) / 0.2e-3",
              "Numerator: 600e-9 x 1.5 = 9e-7.",
              "beta = 9e-7 / 2e-4 = 4.5e-3."],
       ans:"beta = 4.5 x 10^-3 m, that is 4.5 mm between neighbouring bright fringes."}},
  {h:"Diffraction and polarisation",p:["With one slit of width a, each part of the slit sends a wavelet and they cancel in pairs at certain angles, giving dark bands where a sin(theta) = n lambda. The central maximum is twice as wide as the others.","Light is transverse, so its electric field can be confined to one plane. A polariser cuts the amplitude, and two crossed polarisers pass nothing. Reflection at the Brewster angle gives completely polarised light."],
   f:["Central maximum width = 2 lambda D/a","tan(theta_p) = n","I = I0 cos^2(theta)"]}
 ]},
x12p11:{
 intro:"Dual Nature of Radiation and Matter is the photoelectric effect plus de Broglie. It is short, but the graph questions and the numericals are almost certain.",
 objectives:["Use Einstein's photoelectric equation","Read stopping potential and threshold graphs","Compute de Broglie wavelength","State why the wave picture fails for the photoelectric effect"],
 formulas:["E = h nu = hc/lambda","K(max) = h nu - phi0","eV0 = K(max)","Threshold: h nu0 = phi0","de Broglie: lambda = h/p = h/(mv) = h/sqrt(2mK)","hc = 1240 eV nm"],
 sections:[
  {h:"Photoelectric effect",p:["Light above a threshold frequency ejects electrons instantly, with a maximum kinetic energy that depends on frequency, not intensity. The wave picture predicts the opposite on both counts, so light must arrive in packets.","Intensity only sets how many electrons leave per second, which is the saturation current. Raising the frequency raises the stopping potential; changing the metal changes the threshold."],
   ex:{q:"Light of 400 nm falls on a metal of work function 2.0 eV. Find the maximum kinetic energy and the stopping potential.",
       steps:["E = hc/lambda = 1240/400 eV",
              "E = 3.1 eV.",
              "K(max) = E - phi0 = 3.1 - 2.0",
              "K(max) = 1.1 eV.",
              "Stopping potential: eV0 = K(max), so V0 = 1.1."],
       ans:"K(max) = 1.1 eV and the stopping potential is 1.1 V."},
   note:"Graph to remember: K(max) against frequency is a straight line of slope h/e with an x-intercept at nu0; the slope is the same for every metal, only the intercept moves."},
  {h:"de Broglie",p:["If waves can behave like particles, particles can behave like waves, with wavelength h/p. For an electron at a few hundred volts the wavelength is of the order of atomic spacings, which is why electron diffraction works.","A cricket ball has a wavelength so small that no experiment could detect it, which is why we never see everyday objects diffract."],
   f:["lambda = h/(mv)","lambda = h/sqrt(2 m e V) for an electron accelerated through V","lambda(electron) = 12.27/sqrt(V) angstrom"]}
 ]},
x12p12:{
 intro:"Atoms is Rutherford, Bohr and the spectrum. The marks come from the Bohr postulates, the energy and radius formulas, and the spectral series.",
 objectives:["State Rutherford's model and its failure","Use Bohr's postulates to get energy levels","Compute radii, energies and wavelengths","Name the spectral series and their regions"],
 formulas:["r(n) = 0.53 n^2 / Z angstrom","E(n) = -13.6 Z^2/n^2 eV","E(n) - E(m) = h nu","1/lambda = R(1/m^2 - 1/n^2), R = 1.097e7 m^-1","Angular momentum: m v r = n h/(2 pi)"],
 sections:[
  {h:"Rutherford and the problem",p:["Alpha particles mostly passed straight through a gold foil but a few bounced back, which meant almost all the mass sits in a tiny nucleus. The electrons orbit far outside it.","The classical problem: an orbiting electron accelerates, so it should radiate, lose energy and spiral into the nucleus within about a nanosecond. Atoms would also give a continuous spectrum, not lines."],
   note:"This failure is the standard two-mark question. Say both halves: collapse and continuous spectrum."},
  {h:"Bohr's model",p:["Bohr allowed only those orbits where the angular momentum is a whole number of h/2pi, and said an electron radiates only when it jumps between orbits. That gives discrete energies and discrete spectral lines.","The energy is negative and becomes less negative as n rises, so the electron is bound; the ionisation energy of hydrogen from the ground state is 13.6 eV."],
   deriv:["Circular motion: m v^2/r = k e^2/r^2, so m v^2 = k e^2/r.",
          "Quantisation: m v r = n h/(2 pi), so v = n h/(2 pi m r).",
          "Substitute into the force equation: m [n h/(2 pi m r)]^2 = k e^2/r.",
          "Solve for r: r(n) = n^2 h^2/(4 pi^2 m k e^2) = 0.53 n^2 angstrom for hydrogen.",
          "Total energy E = K + U = k e^2/(2r) - k e^2/r = -k e^2/(2r).",
          "Substitute r(n): E(n) = -13.6/n^2 eV."],
   ex:{q:"Find the wavelength of the first line of the Balmer series in hydrogen.",
       steps:["Balmer means the electron lands on n = 2, so m = 2 and the first line is from n = 3.",
              "1/lambda = R (1/4 - 1/9) = 1.097e7 x (5/36)",
              "1/lambda = 1.097e7 x 0.1389 = 1.523e6 m^-1.",
              "lambda = 1 / 1.523e6 = 6.56e-7."],
       ans:"lambda = 6.56 x 10^-7 m, that is 656 nm, the red line of hydrogen."}},
  {h:"Spectra and limits",p:["Lyman lines land on n = 1 and lie in the ultraviolet; Balmer on n = 2 in the visible; Paschen, Brackett and Pfund are infrared. The series limit is where the upper level goes to infinity.","A line's energy is the difference of two levels, so a spectrum reads back the level structure of the atom."]}
 ]}
});
Object.assign(NOTES,{
x12p13:{
 intro:"Nuclei is binding energy, radioactivity and fission. The curve of binding energy per nucleon explains almost every question in the chapter.",
 objectives:["Compute mass defect and binding energy","Use the radioactive decay law and half-life","Distinguish alpha, beta and gamma decay","Explain fission, fusion and why iron is the turning point"],
 formulas:["Mass defect: dm = Z m(p) + (A-Z) m(n) - M","BE = dm x 931.5 MeV, BE per nucleon = BE/A","N = N0 (1/2)^(t/T), N = N0 e^(-lambda t)","lambda = 0.693/T","Activity A = lambda N, half-life relation A = A0(1/2)^(t/T)","R = R0 A^(1/3) for nuclear radius"],
 sections:[
  {h:"Binding energy",p:["The mass of a nucleus is less than the sum of its parts; the missing mass is the energy that holds it together. Binding energy per nucleon rises to about 8.8 MeV near iron and then falls, which is why light nuclei fuse and heavy ones split.","A reaction is possible when the products are more tightly bound than the reactants, so energy is released towards iron from both sides."],
   ex:{q:"A helium nucleus has a mass defect of 0.0304 u. Find its binding energy and the binding energy per nucleon.",
       steps:["BE = dm x 931.5 MeV = 0.0304 x 931.5",
              "BE = 28.3 MeV.",
              "BE per nucleon = 28.3/4",
              "BE per nucleon = 7.1."],
       ans:"BE = 28.3 MeV, about 7.1 MeV per nucleon."}},
  {h:"Radioactivity",p:["Decay is random per nucleus but the law over many nuclei is exponential. Half-life is the time for half of them to go, and it is fixed for each isotope.","Alpha decay drops A by 4 and Z by 2; beta-minus raises Z by 1 with A unchanged; gamma changes neither. That bookkeeping answers most decay-chain questions."],
   f:["N = N0 e^(-lambda t)","T = 0.693/lambda"],
   ex:{q:"A sample of 8 g of a radioisotope has a half-life of 5 days. How much is left after 15 days?",
       steps:["15 days is 15/5 = 3 half-lives.",
              "Remaining fraction = (1/2)^3 = 1/8.",
              "Mass left = 8 x 1/8 = 1."],
       ans:"1 g is left; 7 g has decayed."}},
  {h:"Fission and fusion",p:["Fission of a heavy nucleus releases about 200 MeV per event and needs a critical mass to sustain a chain. Fusion of light nuclei releases more per kilogram but needs enormous temperature to beat the Coulomb barrier.","Both are consequences of the binding energy curve, not exceptions to it."]}
 ]},
x12p14:{
 intro:"Semiconductor Electronics is the shortest scoring chapter in the physics paper: bands, the junction, the diode, and one or two transistor questions.",
 objectives:["Distinguish conductors, insulators and semiconductors by band gap","Explain the p-n junction, depletion layer and barrier potential","Use a diode in forward and reverse bias","Compute current gain and voltage gain of a transistor"],
 formulas:["Energy gap: Si 1.1 eV, Ge 0.7 eV, diamond 5.5 eV","n(e) n(h) = n(i)^2","Diode equation: I = I0 (e^(eV/kT) - 1)","Transistor: beta = Ic/Ib, alpha = Ic/Ie, beta = alpha/(1-alpha)","Voltage gain = beta x (R(out)/R(in))"],
 sections:[
  {h:"Bands and doping",p:["A semiconductor has a small gap between the filled valence band and the empty conduction band, so a little thermal energy lifts electrons across. Doping with a pentavalent atom adds free electrons; a trivalent atom adds holes.","A doped crystal stays neutral overall: the extra electron comes with a positive donor ion sitting still in the lattice."],
   f:["n-type: donor level just below the conduction band","p-type: acceptor level just above the valence band"]},
  {h:"The junction",p:["At the junction electrons and holes diffuse and recombine, leaving a depletion layer with a field that stops further diffusion. That built-in potential is about 0.3 V for germanium and 0.7 V for silicon.","Forward bias narrows the layer and current flows once the barrier is crossed; reverse bias widens it and only a small leakage current flows until breakdown."],
   note:"A diode is not a resistor: the forward current rises almost exponentially after the knee, which is why the graph is a curve and not a line."},
  {h:"Transistor",p:["In a common-emitter amplifier a small base current controls a large collector current. The current gain beta is typically 50 to 300, and the voltage gain is the current gain times the ratio of output to input resistance.","The transistor is a current-controlled device, not a voltage amplifier in the ideal sense; the power gain is the product of the two gains."],
   ex:{q:"A transistor has beta = 100 and a base current of 20 microampere. Find the collector and emitter currents.",
       steps:["Ic = beta x Ib = 100 x 20e-6",
              "Ic = 2e-3 A = 2 mA.",
              "Ie = Ic + Ib = 2 mA + 0.02 mA",
              "Ie = 2.02 mA."],
       ans:"Ic = 2 mA and Ie = 2.02 mA."}}
 ]},
x12c4:{
 intro:"The d- and f-Block Elements is a memory chapter with a few trends to explain. Colour, oxidation states and the two potassium compounds are the reliable marks.",
 objectives:["Write the electronic configuration of the 3d series","Explain why transition metals show variable oxidation states","Account for colour and magnetic behaviour","Describe the reactions of KMnO4 and K2Cr2O7"],
 sections:[
  {h:"Configuration and trends",p:["The 3d series fills after 4s because the 4s orbital is slightly lower in energy. Chromium and copper are exceptions: a half-filled or fully filled d subshell is more stable, so Cr is 3d5 4s1 and Cu is 3d10 4s1.","Atomic radius falls at first and then barely changes, because the added d electrons shield the nuclear charge poorly. Melting points peak around the middle of the series where the most unpaired d electrons can bond."],
   rxn:["Cr: [Ar] 3d5 4s1","Cu: [Ar] 3d10 4s1","Fe: [Ar] 3d6 4s2"]},
  {h:"Colour and magnetism",p:["A partly filled d subshell allows d-d transitions, so most transition metal ions are coloured; Zn2+ and Sc3+ are colourless because the subshell is empty or full.","Unpaired d electrons make the ion paramagnetic. The spin-only moment is about sqrt(n(n+2)) Bohr magnetons, which is a quick numerical."],
   f:["mu = sqrt(n(n+2)) BM","Fe3+ with 5 unpaired: mu = 5.9 BM"]},
  {h:"KMnO4 and K2Cr2O7",p:["Both are strong oxidising agents in acidic solution and both change colour on being reduced, which is why they are self-indicating in titrations. Permanganate is purple going to almost colourless Mn2+; dichromate is orange going to green Cr3+.","In alkaline or neutral solution permanganate goes to brown MnO2 instead, which changes the stoichiometry and is a common trap."],
   rxn:["MnO4- + 8H+ + 5e- -> Mn2+ + 4H2O (acidic)","MnO4- + 2H2O + 3e- -> MnO2 + 4OH- (neutral or alkaline)","Cr2O7^2- + 14H+ + 6e- -> 2Cr3+ + 7H2O","2 MnO4- + 5 C2O4^2- + 16H+ -> 2Mn2+ + 10CO2 + 8H2O"]}
 ]},
x12c5:{
 intro:"Coordination Compounds is the chapter of ligands, naming and crystal field splitting. Learn the naming rules and the shapes and most marks follow.",
 objectives:["Write IUPAC names and formulas of complexes","Count the coordination number and oxidation state","Use VBT or CFT to explain colour and magnetism","Identify the types of isomerism"],
 sections:[
  {h:"Terms and naming",p:["A complex has a central metal ion surrounded by ligands that donate electron pairs. The coordination number is the number of donor atoms, not the number of ligands, so ethylenediamine counts twice.","In naming, ligands come alphabetically before the metal, anionic complexes end in -ate, and the oxidation state is written in Roman numerals in brackets."],
   list:["[Co(NH3)6]Cl3: hexaamminecobalt(III) chloride","K4[Fe(CN)6]: potassium hexacyanoferrate(II)","[Pt(NH3)2Cl2]: diamminedichloroplatinum(II)"]},
  {h:"Crystal field splitting",p:["Ligands split the five d orbitals into a lower set and a higher set. The size of the gap decides colour: absorbed light promotes an electron across the gap, and we see the complement.","Strong-field ligands such as CN- pair the electrons up and give low spin; weak-field ligands such as H2O or Cl- leave them unpaired and give high spin. This is why [Fe(CN)6]4- is diamagnetic while [Fe(H2O)6]2+ is paramagnetic."],
   f:["4-coordinate tetrahedral: sp3, no example of low spin","4-coordinate square planar: dsp2, usually Ni(II), Pt(II)","6-coordinate: sp3d2 (outer, high spin) or d2sp3 (inner, low spin)"]},
  {h:"Isomerism",p:["Geometrical isomerism appears in square planar and octahedral complexes where two different groups can be adjacent (cis) or opposite (trans). Optical isomerism appears where the complex and its mirror image are not superimposable, as in [Co(en)3]3+.","Ionisation, hydrate and linkage isomerism come from which ion or atom sits inside the coordination sphere."],
   rxn:["[Co(NH3)4Cl2]+ has cis and trans forms","[Co(en)3]3+ is optically active, d and l forms"]}
 ]}
});
(function(){
 const put=(id,re,patch)=>{const n=NOTES[id];if(!n)return;const s=(n.sections||[]).find(x=>re.test(x.h));if(s)Object.assign(s,patch);};
 put('x12c1',/concentrat|colligat|propert/i,{rxn:["Raoult: p = p0 x(solvent)","Relative lowering: (p0 - p)/p0 = x(solute)","Elevation: dTb = Kb m","Depression: dTf = Kf m","Osmotic pressure: pi = C R T, or pi = i C R T for electrolytes"]});
 put('x12c2',/nernst|electrode|cell/i,{rxn:["E(cell) = E(cathode) - E(anode)","Nernst: E = E0 - (0.059/n) log([products]/[reactants]) at 298 K","At equilibrium E(cell) = 0, so log K = n E0/0.059","Conductivity: kappa = G l/A, molar conductivity = 1000 kappa/M","Kohlrausch: molar conductivity at infinite dilution is the sum of ion contributions"]});
})();
Object.assign(NOTES,{
x12c6:{
 intro:"Haloalkanes and Haloarenes is mechanism plus named reactions. The marks sit in SN1 against SN2, the order of reactivity, and three or four named conversions.",
 objectives:["Name haloalkanes and haloarenes by IUPAC rules","Compare SN1 and SN2 on rate, stereochemistry and solvent","Explain why haloarenes are far less reactive than haloalkanes","Write the named reactions: Finkelstein, Swarts, Wurtz, Sandmeyer"],
 sections:[
  {h:"SN1 and SN2",p:["SN2 is one step: the nucleophile attacks as the halide leaves, so the rate depends on both. It prefers a primary halide, a strong nucleophile and a polar aprotic solvent, and it inverts the configuration.","SN1 goes through a carbocation, so the rate depends only on the halide and follows carbocation stability: tertiary fastest. It gives a racemic mixture because the flat carbocation is attacked from either side."],
   list:["SN1: 3 degree > 2 degree > 1 degree, racemisation, polar protic solvent","SN2: 1 degree > 2 degree > 3 degree, inversion, polar aprotic solvent","Allyl and benzyl halides are fast by both routes"],
   rxn:["R-X + OH- (aq) -> R-OH + X-","R-X + KCN -> R-CN + KX (then hydrolysis gives the acid)","R-X + NH3 -> R-NH2"]},
  {h:"Haloarenes",p:["The carbon-halogen bond in chlorobenzene has partial double bond character because the lone pairs on the halogen delocalise into the ring, so it is short and hard to break.","Nucleophilic substitution in haloarenes needs harsh conditions and works best when electron-withdrawing groups sit at the ortho and para positions, which stabilise the intermediate."],
   note:"Do not write SN1 for chlorobenzene: a phenyl cation is far too unstable."},
  {h:"Named reactions",p:["These are the conversions that appear as two-mark questions, so learn the reagent and the product for each."],
   rxn:["Finkelstein: R-X + NaI (dry acetone) -> R-I","Swarts: R-X + AgF -> R-F","Wurtz: 2 R-X + 2Na (dry ether) -> R-R","Sandmeyer: Ar-N2+Cl- + CuCl/HCl -> Ar-Cl + N2","Williamson: R-O-Na + R'-X -> R-O-R'","Friedel-Crafts: Ar-H + R-Cl (AlCl3) -> Ar-R"]}
 ]},
x12c7:{
 intro:"Alcohols, Phenols and Ethers is preparation, properties and the tests that tell them apart. The distinguishing tests are worth marks every year.",
 objectives:["Write the main preparations of alcohols and phenols","Explain the acidity order of alcohols and phenols","Write oxidation and dehydration reactions","Use Lucas, iodoform and FeCl3 tests"],
 sections:[
  {h:"Preparation",p:["Alcohols come from haloalkanes by hydrolysis, from aldehydes by reduction, and industrially from hydration of alkenes. Phenol is made industrially from cumene, and in the laboratory from diazonium salts by warming with water.","Grignard reagents add to carbonyls to give alcohols; the type of alcohol depends on the carbonyl used."],
   rxn:["R-X + aq KOH -> R-OH","R-CHO + H2/Ni -> R-CH2OH","C6H5N2+Cl- + H2O (warm) -> C6H5OH + N2 + HCl","R-MgX + HCHO -> primary alcohol after hydrolysis"]},
  {h:"Acidity and reactions",p:["Phenol is far more acidic than an alcohol because the phenoxide ion is stabilised by resonance with the ring; electron-withdrawing groups such as NO2 increase the acidity further. Alcohols are only weakly acidic.","Alcohols dehydrate with concentrated sulphuric acid to alkenes, oxidise to aldehydes or acids depending on the reagent, and form esters with acid chlorides."],
   rxn:["R-OH + conc H2SO4 (443 K) -> alkene + H2O","Primary alcohol + PCC -> aldehyde","Primary alcohol + KMnO4 (hot) -> carboxylic acid","Phenol + Br2 water -> 2,4,6-tribromophenol (white precipitate)","Phenol + neutral FeCl3 -> violet colour"]},
  {h:"Distinguishing tests",p:["Lucas reagent gives cloudiness at once with tertiary alcohols, in about five minutes with secondary, and needs heating with primary. The iodoform test is positive for ethanol and for any methyl ketone. Ferric chloride gives a violet colour with phenols and nothing with alcohols."],
   list:["Lucas: 3 degree immediate, 2 degree in 5 min, 1 degree on heating","Iodoform: CH3CH2OH and CH3CO- compounds give yellow CHI3","FeCl3: violet with phenol, no colour with alcohol"]}
 ]}
});
(function(){
 const put=(id,re,patch)=>{const n=NOTES[id];if(!n)return;const s=(n.sections||[]).find(x=>re.test(x.h));if(s)Object.assign(s,patch);};
 put('x12m1',/invert|function|relation/i,{
  ex:{q:"Show that f(x) = 2x + 3 from R to R is invertible, and find its inverse.",
      steps:["One-one: let f(x1) = f(x2). Then 2x1 + 3 = 2x2 + 3, so x1 = x2.",
             "Onto: take any y in R and set x = (y - 3)/2, which is a real number for every y.",
             "Then f(x) = 2((y-3)/2) + 3 = y, so every y has a pre-image.",
             "Since f is both one-one and onto, it is invertible, and f inverse(y) = (y - 3)/2.",
             "Check: f(f inverse(x)) = 2((x-3)/2) + 3 = x."],
      ans:"f inverse(x) = (x - 3)/2, defined for all real x."}});
 put('x12m3',/operation|matrix|matrices|symmetric/i,{
  ex:{q:"For A = [[1,2],[3,4]], find A squared and its determinant.",
      steps:["A squared = A x A, multiplying row by column.",
             "Entry (1,1): 1x1 + 2x3 = 7. Entry (1,2): 1x2 + 2x4 = 10.",
             "Entry (2,1): 3x1 + 4x3 = 15. Entry (2,2): 3x2 + 4x4 = 22.",
             "A squared = [[7,10],[15,22]].",
             "det A = (1)(4) - (2)(3) = 4 - 6 = -2."],
      ans:"A squared = [[7,10],[15,22]] and det A = -2."}});
 put('x12m5',/continuit|differenti/i,{
  ex:{q:"Show that f(x) = |x| is continuous but not differentiable at x = 0.",
      steps:["Left limit as x tends to 0: |x| tends to 0. Right limit also 0. f(0) = 0, so f is continuous at 0.",
             "Left derivative at 0: [|0-h| - 0]/(-h) = h/(-h) = -1.",
             "Right derivative at 0: [|0+h| - 0]/h = h/h = +1.",
             "The two one-sided derivatives differ, so the derivative at 0 does not exist.",
             "The graph has a sharp corner at the origin, which is exactly what a missing derivative looks like."],
      ans:"Continuous at 0, not differentiable at 0, because the left derivative is -1 and the right is +1."}});
})();
Object.assign(NOTES,{
x12c8:{
 intro:"Aldehydes, Ketones and Carboxylic Acids is the biggest organic chapter of the paper. Learn the tests that separate the carbonyls, then the named reactions.",
 objectives:["Prepare aldehydes and ketones and tell them apart","Use Tollens, Fehling and iodoform tests","Write aldol, Cannizzaro and Clemmensen reactions","Explain the acidity of carboxylic acids"],
 sections:[
  {h:"Preparation and tests",p:["Aldehydes come from oxidation of primary alcohols with PCC, or from acid chlorides by Rosenmund reduction. Ketones come from secondary alcohols or from acid chlorides with dialkyl cadmium.","Tollens and Fehling are positive only for aldehydes, because only an aldehyde can be oxidised easily. The iodoform test is positive for methyl ketones and for ethanol."],
   rxn:["R-CHO + 2[Ag(NH3)2]+ + 3OH- -> R-COO- + 2Ag (mirror) + 4NH3 + 2H2O","R-CHO + 2Cu2+ + 5OH- -> R-COO- + Cu2O (red) + 3H2O","CH3-CO-R + 3I2 + 4NaOH -> CHI3 (yellow) + R-COONa + 3NaI + 3H2O"]},
  {h:"Named reactions",p:["Aldol condensation needs an alpha hydrogen, so it fails for benzaldehyde and formaldehyde, which is exactly why those two undergo Cannizzaro instead. Clemmensen reduces a carbonyl all the way to CH2 in acidic zinc amalgam.","The alpha hydrogen also explains why aldehydes with alpha hydrogens enolise and why acidity at the alpha carbon matters."],
   rxn:["Aldol: 2 CH3CHO (dil NaOH) -> CH3-CH(OH)-CH2-CHO, then heat gives CH3-CH=CH-CHO","Cannizzaro: 2 C6H5CHO + NaOH -> C6H5CH2OH + C6H5COONa","Clemmensen: R2C=O + Zn-Hg/HCl -> R2CH2","Wolff-Kishner: R2C=O + NH2NH2/KOH -> R2CH2","Haloform: CH3CO-R + X2/NaOH -> CHX3 + RCOO-"]},
  {h:"Carboxylic acids",p:["Acidity falls as electron-donating groups are added and rises with electron-withdrawing groups. Chloroacetic acid is stronger than acetic acid because chlorine pulls electron density away and stabilises the carboxylate.","Formic acid is the strongest of the simple acids and also reduces Tollens, which is a favourite one-mark question."],
   f:["Order: HCOOH > CH3COOH for the simple acids","Cl3C-COOH > Cl2CH-COOH > ClCH2-COOH > CH3COOH","Acid + NaHCO3 gives CO2, which distinguishes it from a phenol"]}
 ]},
x12c9:{
 intro:"Amines is preparation, basicity order and diazonium chemistry. The basicity order in water against in solvent is the standard trap.",
 objectives:["Classify amines and name them","Explain the basicity order in water","Write Hoffmann bromamide and Gabriel preparations","Use diazonium salts for the coupling and Sandmeyer reactions"],
 sections:[
  {h:"Basicity",p:["In water the order for methylamines is secondary > primary > tertiary > ammonia, because the inductive effect raises electron density while solvation of the cation also matters. Tertiary falls last because its cation is poorly solvated.","In the gas phase, where solvation plays no part, the order is simply tertiary > secondary > primary > ammonia. Aromatic amines are far weaker because the lone pair delocalises into the ring."],
   list:["Water: (CH3)2NH > CH3NH2 > (CH3)3N > NH3","Gas phase: (CH3)3N > (CH3)2NH > CH3NH2 > NH3","Aniline is weaker than ammonia; a nitro group makes it weaker still"],
   rxn:["C6H5NH2 + H2O <-> C6H5NH3+ + OH- (weak base)"]},
  {h:"Preparation",p:["Hoffmann bromamide removes the carbonyl carbon, so the amine has one carbon fewer than the amide. Gabriel phthalimide gives a pure primary amine with no secondary or tertiary contamination, which is why it is preferred in the laboratory.","Nitro compounds reduce to amines: in acidic tin and HCl to the salt, in neutral iron to the free amine."],
   rxn:["R-CONH2 + Br2 + 4KOH -> R-NH2 + K2CO3 + 2KBr + 2H2O","R-X + KCN -> R-CN, then LiAlH4 gives R-CH2NH2","C6H5NO2 + Sn/HCl -> C6H5NH2 (after base workup)"]},
  {h:"Diazonium salts",p:["Nitrous acid with aniline at 273 to 278 K gives the diazonium salt, which is stable only in the cold. Warm it and it hydrolyses to phenol.","The salt is the gateway to a huge range of substituted benzenes: Sandmeyer for halogen, coupling with phenol or naphthol for an azo dye."],
   rxn:["C6H5NH2 + NaNO2 + 2HCl (273 K) -> C6H5N2+Cl- + NaCl + 2H2O","C6H5N2+Cl- + CuCN/KCN -> C6H5CN + N2","C6H5N2+Cl- + C6H5OH (alkaline) -> p-hydroxyazobenzene (orange dye)","C6H5N2+Cl- + HBF4 -> C6H5F + N2"]}
 ]}
});
Object.assign(NOTES,{
x12c10:{
 intro:"Biomolecules is a definitions chapter. Carbohydrate classification, the structure of proteins and the nucleic acid bases cover most of the paper.",
 objectives:["Classify carbohydrates and give the reactions of glucose","Explain the four levels of protein structure","Distinguish enzymes from ordinary catalysts","Name the nucleic acids and their bases"],
 sections:[
  {h:"Carbohydrates",p:["Monosaccharides cannot be hydrolysed further, oligosaccharides give two to ten units, and polysaccharides give many. Sucrose is a non-reducing sugar because the glycosidic bond ties up both anomeric carbons; maltose and lactose are reducing.","Glucose gives a positive Tollens test and reacts with bromine water to gluconic acid, which is how the aldehyde group is shown. It exists mostly as a cyclic hemiacetal in solution."],
   rxn:["C6H12O6 + Br2 water -> gluconic acid","Glucose + Tollens -> silver mirror","Sucrose + H2O (invertase or acid) -> glucose + fructose","Starch + I2 -> blue-black colour"]},
  {h:"Proteins",p:["Amino acids join by peptide bonds. Primary structure is the sequence, secondary is the local folding such as the alpha helix and beta sheet held by hydrogen bonds, tertiary is the overall three-dimensional shape, and quaternary is how several chains assemble.","Denaturation destroys the secondary and tertiary structure but not the primary sequence, which is why the peptide bonds survive boiling while the enzyme stops working."],
   list:["Essential amino acids cannot be made by the body and must come from food","Zwitterion: the amino acid carries both charges near neutral pH","Isoelectric point: the pH at which the net charge is zero"]},
  {h:"Enzymes and nucleic acids",p:["Enzymes are highly specific and work at mild temperature and pH, so they are far faster than inorganic catalysts. Each has an active site whose shape fits one substrate, which explains the lock and key picture.","DNA holds deoxyribose and the bases A, T, G, C in a double helix with A pairing to T and G to C. RNA holds ribose and uracil in place of thymine, and comes as mRNA, tRNA and rRNA."],
   f:["DNA: A-T, G-C, two hydrogen bonds in A-T and three in G-C","Nucleotide = base + sugar + phosphate","A DNA strand runs 5 prime to 3 prime; the two strands are antiparallel"]}
 ]},
x12m2:{
 intro:"Inverse Trigonometric Functions is a short chapter with one habit to learn: always check the principal value branch before writing an answer.",
 objectives:["State the domain and principal range of each inverse function","Evaluate expressions using the principal branch","Use the sum and difference formulas"],
 formulas:["sin inverse x: domain [-1,1], range [-pi/2, pi/2]","cos inverse x: domain [-1,1], range [0, pi]","tan inverse x: domain R, range (-pi/2, pi/2)","sin inverse x + cos inverse x = pi/2","tan inverse x + tan inverse y = tan inverse((x+y)/(1-xy))","2 tan inverse x = tan inverse(2x/(1-x^2))"],
 sections:[
  {h:"Principal value",p:["Each inverse function is many-valued unless a branch is fixed, so the principal value is the one in the stated range. Every answer must sit in that range.","The classic trap is sin inverse(sin theta) when theta lies outside the principal range: the answer is not theta but the value inside the range with the same sine."],
   ex:{q:"Find sin inverse(sin 2 pi/3).",
       steps:["2 pi/3 is about 2.09 rad, which is outside the principal range [-pi/2, pi/2].",
              "sin(2 pi/3) = sin(pi - 2 pi/3) = sin(pi/3).",
              "pi/3 is about 1.05 rad, which is inside the principal range.",
              "So sin inverse(sin 2 pi/3) = pi/3."],
       ans:"pi/3, not 2 pi/3."}},
  {h:"Simplifying expressions",p:["Substitution is the standard move: put x = sin theta or x = tan theta, simplify, then convert back. Choose the substitution that matches the domain of x, usually x in [-1,1] for sine and cosine.","The sum formulas follow from the corresponding trigonometric addition formulas, restricted to the branch where the result is valid."],
   ex:{q:"Evaluate tan inverse(1) + tan inverse(2).",
       steps:["Use tan inverse x + tan inverse y = tan inverse((x+y)/(1-xy)) when xy < 1.",
              "Here x = 1, y = 2, so xy = 2, which is greater than 1, so the formula needs a pi adjustment.",
              "Simpler: tan inverse 1 = pi/4, and tan inverse 2 is about 1.107 rad.",
              "Sum is about 0.785 + 1.107 = 1.892 rad, which is about 3 pi/5.",
              "Direct check: tan(1.892) = -3, and (1+2)/(1-2) = -3, so the value is correct with the pi shift."],
       ans:"About 1.89 rad, that is tan inverse(-3) + pi. The formula gives the right tangent, but the quadrant has to be corrected."}}
 ]},
x12m4:{
 intro:"Determinants is calculation plus one property trick. Most questions are decided by spotting that a determinant is zero from its structure.",
 objectives:["Expand a determinant of order 2 and 3","Use the properties to simplify before expanding","Find the area of a triangle and solve linear equations","Find the inverse using the adjoint"],
 formulas:["2x2: det = a d - b c","Area of triangle = (1/2) |x1(y2-y3) + x2(y3-y1) + x3(y1-y2)|","Cramer: x = D1/D, y = D2/D when D is not zero","A inverse = adj(A)/det(A), valid when det A is not zero","(AB) inverse = B inverse A inverse"],
 sections:[
  {h:"Properties that save time",p:["If two rows are identical or proportional, the determinant is zero. If a row is a sum of multiples of the others, it is zero. Swapping two rows changes the sign; multiplying one row by k multiplies the determinant by k.","Adding a multiple of one row to another leaves it unchanged, which is the move that creates zeros before expanding."],
   list:["Two equal rows: det = 0","All entries of a row zero: det = 0","det(kA) = k^n det(A) for order n","det(A transpose) = det(A)","det(AB) = det(A) det(B)"]},
  {h:"Inverse and equations",p:["The adjoint is the transpose of the cofactor matrix. Dividing it by the determinant gives the inverse, which exists only when the determinant is not zero.","A system of linear equations is consistent with a unique solution when the coefficient determinant is not zero; when it is zero, the system either has no solution or infinitely many."],
   ex:{q:"Find the inverse of A = [[2,3],[1,4]].",
       steps:["det A = (2)(4) - (3)(1) = 8 - 3 = 5, which is not zero, so the inverse exists.",
              "Cofactor matrix: [[4,-1],[-3,2]].",
              "Adjoint = transpose of the cofactor matrix = [[4,-3],[-1,2]].",
              "A inverse = (1/5) [[4,-3],[-1,2]].",
              "Check: A x A inverse = (1/5) [[8-3, -6+6],[4-4, -3+8]] = (1/5)[[5,0],[0,5]] = I."],
       ans:"A inverse = (1/5)[[4,-3],[-1,2]]."}}
 ]}
});
Object.assign(NOTES,{
x12m6:{
 intro:"Application of Derivatives is the chapter where calculus becomes a tool: rates, tangents, increasing and decreasing, maxima and minima. Most of the paper's marks here are in one long maxima question.",
 objectives:["Use the derivative as a rate of change","Write the tangent and normal at a point","Find intervals of increase and decrease","Solve maxima and minima problems, including word problems"],
 formulas:["Rate: dy/dt = (dy/dx)(dx/dt)","Tangent slope = dy/dx at the point; normal slope = -1/(dy/dx)","Increasing where dy/dx > 0, decreasing where dy/dx < 0","Second derivative test: f''(c) > 0 gives a minimum, f''(c) < 0 a maximum","Maxima problems: write the quantity, differentiate, set to zero, check the second derivative"],
 sections:[
  {h:"Rates and tangents",p:["If two quantities change with time, their rates are linked by the chain rule. That is the whole method for related rates: differentiate the relation, then substitute.","The tangent at a point is the line with the derivative as its slope. The normal is perpendicular to it, so its slope is the negative reciprocal."],
   ex:{q:"A balloon's radius grows at 2 cm per second. How fast is the volume growing when the radius is 5 cm?",
       steps:["V = (4/3) pi r^3, so dV/dr = 4 pi r^2.",
              "dV/dt = (dV/dr)(dr/dt) = 4 pi r^2 x 2.",
              "At r = 5: 4 pi (25) x 2 = 200 pi.",
              "Units: cm^3 per second."],
       ans:"dV/dt = 200 pi cm^3 per second, about 628 cm^3/s."}},
  {h:"Increasing, decreasing, maxima",p:["A function rises where its derivative is positive and falls where it is negative. Critical points are where the derivative is zero or does not exist; only the sign change around them decides whether they are maxima, minima or neither.","For a word problem, write the quantity to be optimised in one variable, use the constraint to eliminate the rest, differentiate and check the second derivative at the critical point."],
   ex:{q:"Find the turning points of f(x) = x^3 - 3x and say which is which.",
       steps:["f'(x) = 3x^2 - 3 = 3(x^2 - 1), so f' = 0 at x = 1 and x = -1.",
              "f''(x) = 6x.",
              "At x = 1: f'' = 6 > 0, so it is a minimum, and f(1) = 1 - 3 = -2.",
              "At x = -1: f'' = -6 < 0, so it is a maximum, and f(-1) = -1 + 3 = 2.",
              "Increasing on x < -1 and x > 1, decreasing between them."],
       ans:"Local maximum 2 at x = -1 and local minimum -2 at x = 1."}}
 ]},
x12m7:{
 intro:"Integrals is the biggest chapter in the maths paper and the one that rewards practice over reading. Learn the standard forms, then the three techniques: substitution, by parts, partial fractions.",
 objectives:["Integrate standard functions from memory","Use substitution, by parts and partial fractions","Evaluate definite integrals and use their properties","Apply the fundamental theorem of calculus"],
 formulas:["Integral of x^n = x^(n+1)/(n+1) + C, n not -1","Integral of 1/x = log|x| + C","Integral of e^x = e^x + C, of sin x = -cos x + C","By parts: integral u dv = uv - integral v du","Definite integral property: integral from a to b = F(b) - F(a)","Integral of 1/(a^2+x^2) = (1/a) tan inverse(x/a) + C"],
 sections:[
  {h:"Substitution",p:["If the integrand contains a function and its derivative, substitute the inner function. The whole point is to turn the integral into a standard form before doing anything else.","Change the limits as well when the integral is definite, and change back only if you return to the original variable."],
   ex:{q:"Evaluate the integral of 2x(x^2 + 1)^5 dx.",
       steps:["Put t = x^2 + 1, so dt = 2x dx.",
              "The integral becomes the integral of t^5 dt.",
              "That is t^6/6 + C.",
              "Back substitute: (x^2 + 1)^6 / 6 + C.",
              "Check by differentiating: 6(x^2+1)^5 (2x)/6 = 2x(x^2+1)^5, which is the integrand."],
       ans:"(x^2 + 1)^6 / 6 + C."}},
  {h:"By parts and partial fractions",p:["By parts is for a product of two different kinds of function, such as x times e^x or x times sin x. Choose u as the function that gets simpler when differentiated, using the order inverse, log, algebraic, trig, exponential.","Partial fractions are for a rational function whose denominator factorises. Split it, integrate each piece, and expect logarithms."],
   f:["Integral x e^x dx = x e^x - e^x + C","Integral x sin x dx = -x cos x + sin x + C","Integral log x dx = x log x - x + C","1/((x-a)(x-b)) splits into A/(x-a) + B/(x-b)"]},
  {h:"Definite integrals",p:["The definite integral is the area under the curve between two limits, and the fundamental theorem says to find any antiderivative and subtract.","The symmetry properties save time: an odd function over symmetric limits gives zero, and an even one doubles."],
   note:"If a definite integral looks impossible, try the property f(x) = f(a + b - x) before anything else. It turns many board questions into one line."}
 ]},
x12m8:{
 intro:"Application of Integrals is a short chapter: find the area between curves. Draw the picture first, then decide the limits.",
 objectives:["Find the area under a curve between two ordinates","Find the area between two curves","Choose between integrating with respect to x and y"],
 formulas:["Area = integral from a to b of y dx","Area between curves = integral of (upper - lower) dx","Area with respect to y = integral of x dy","Area of a circle of radius r = pi r^2, of an ellipse = pi a b"],
 sections:[
  {h:"Area under a curve",p:["The integral of y with respect to x adds up thin vertical strips. When the curve crosses the axis inside the limits, split the integral, because the signed areas cancel otherwise.","If the region is easier to describe as horizontal strips, integrate x with respect to y instead. The answer is the same; the work is not."],
   ex:{q:"Find the area under y = x^2 between x = 0 and x = 2.",
       steps:["Area = integral from 0 to 2 of x^2 dx.",
              "Antiderivative: x^3/3.",
              "Evaluate: 8/3 - 0 = 8/3.",
              "Units: square units."],
       ans:"8/3 square units, about 2.67."}},
  {h:"Area between two curves",p:["Subtract the lower curve from the upper one and integrate between the points where they meet. Find the intersection points first, since they are the limits.","Draw the sketch before writing anything. Most lost marks here come from taking the curves in the wrong order or using the wrong limits, not from the integration."],
   f:["Area between y = f(x) and y = g(x): integral (f - g) dx between the intersections","Circle x^2 + y^2 = r^2 has area pi r^2","Ellipse x^2/a^2 + y^2/b^2 = 1 has area pi a b"]}
 ]},
x12m9:{
 intro:"Differential Equations looks hard and is mostly mechanical: identify the type, separate or find the integrating factor, integrate, then apply the condition.",
 objectives:["Find the order and degree of an equation","Solve by separation of variables","Solve a linear equation with an integrating factor","Use an initial condition to fix the constant"],
 formulas:["Order = highest derivative; degree = power of the highest derivative","Variable separable: f(y) dy = g(x) dx, then integrate both sides","Linear form dy/dx + Py = Q, integrating factor e^(integral P dx)","Solution: y (IF) = integral Q (IF) dx + C","Homogeneous: put y = vx, so dy/dx = v + x dv/dx"],
 sections:[
  {h:"Order, degree and separation",p:["The order is the highest derivative present and the degree is its power once the equation is polynomial in derivatives. Get these right first, they are easy marks.","If the variables can be separated, do it: move every y to one side and every x to the other, then integrate both sides and add one constant only."],
   ex:{q:"Solve dy/dx = y/x.",
       steps:["Separate: dy/y = dx/x.",
              "Integrate both sides: log|y| = log|x| + c.",
              "Combine the logarithms: log|y| = log|Cx|, where c = log|C|.",
              "So y = Cx.",
              "Check: dy/dx = C, and y/x = C. Both sides agree."],
       ans:"y = Cx."}},
  {h:"Linear equations",p:["Write the equation as dy/dx + Py = Q, where P and Q depend only on x. Multiply through by the integrating factor so the left side becomes the derivative of a product, then integrate.","The integrating factor is always e to the integral of P, and it is never negative, so no modulus is needed."],
   f:["IF = e^(integral P dx)","Solution: y IF = integral Q IF dx + C","For dy/dx + y/x = x^2, IF = x, so xy = x^4/4 + C"]}
 ]}
});
Object.assign(NOTES,{
x12m10:{
 intro:"Vector Algebra is definitions plus three products. Once direction ratios and the dot and cross products are automatic, the chapter is quick marks.",
 objectives:["Add, subtract and scale vectors in component form","Find the dot product and the angle between vectors","Use the cross product for area and perpendicular vectors","Write the scalar triple product and use it for coplanarity"],
 formulas:["a = a1 i + a2 j + a3 k, |a| = sqrt(a1^2+a2^2+a3^2)","a.b = a1b1 + a2b2 + a3b3 = |a||b| cos(theta)","a x b = |a||b| sin(theta) n, area of triangle = half |a x b|","Projection of a on b = (a.b)/|b|","a perpendicular to b when a.b = 0","Scalar triple product [a b c] = 0 means coplanar"],
 sections:[
  {h:"Dot product",p:["The dot product measures how much one vector points along another. It gives the angle between them, the projection of one on the other, and a quick test for perpendicularity.","If the dot product is zero and neither vector is zero, the vectors are perpendicular. That single fact answers most of the geometry questions in the chapter."],
   ex:{q:"Find the angle between a = i + 2j + 3k and b = 2i - j + 4k.",
       steps:["a.b = (1)(2) + (2)(-1) + (3)(4) = 2 - 2 + 12 = 12.",
              "|a| = sqrt(1 + 4 + 9) = sqrt 14.",
              "|b| = sqrt(4 + 1 + 16) = sqrt 21.",
              "cos(theta) = 12 / (sqrt 14 x sqrt 21) = 12 / sqrt 294.",
              "sqrt 294 is about 17.15, so cos(theta) is about 0.700."],
       ans:"theta is about 45.6 degrees."}},
  {h:"Cross product",p:["The cross product gives a vector perpendicular to both, with magnitude equal to the area of the parallelogram they span. Half of that magnitude is the area of the triangle.","Use the determinant form with i, j, k in the first row and the two vectors below. Watch the signs on the j term, which is where most errors happen."],
   f:["a x b = (a2b3 - a3b2) i - (a1b3 - a3b1) j + (a1b2 - a2b1) k","Area of parallelogram = |a x b|","Unit vector perpendicular to both = (a x b)/|a x b|"]},
  {h:"Triple product",p:["The scalar triple product gives the volume of the parallelepiped, and it is zero exactly when the three vectors are coplanar. That is the standard test for four coplanar points: three vectors from one of them."],
   f:["[a b c] = a.(b x c)","Volume of parallelepiped = |[a b c]|","Coplanar when [a b c] = 0"]}
 ]},
x12m11:{
 intro:"Three Dimensional Geometry is lines and planes in space. Learn the two standard forms and the angle and distance formulas, and most questions fall out in two lines.",
 objectives:["Write a line in vector and Cartesian form","Find the angle between two lines and between a line and a plane","Write the equation of a plane in normal and Cartesian form","Find the shortest distance between skew lines"],
 formulas:["Line: r = a + t b, or (x-x1)/l = (y-y1)/m = (z-z1)/n","Angle between lines: cos(theta) = (b1.b2)/(|b1||b2|)","Plane: r.n = d, or lx + my + nz = d","Angle between line and plane: sin(theta) = (b.n)/(|b||n|)","Distance of a point from a plane = |ax1+by1+cz1-d| / sqrt(a^2+b^2+c^2)","Skew lines distance = |(a2-a1).(b1 x b2)| / |b1 x b2|"],
 sections:[
  {h:"Lines",p:["A line needs a point and a direction. The direction ratios are proportional to the components of the direction vector, so the Cartesian form is just the vector form written out.","Two lines are parallel when their direction vectors are proportional, perpendicular when the dot product is zero, and skew when they are neither parallel nor intersecting."],
   ex:{q:"Find the angle between the lines with direction ratios (1, 1, 2) and (2, -1, 1).",
       steps:["Dot product: 1x2 + 1x(-1) + 2x1 = 2 - 1 + 2 = 3.",
              "|b1| = sqrt(1+1+4) = sqrt 6, |b2| = sqrt(4+1+1) = sqrt 6.",
              "cos(theta) = 3 / (sqrt 6 x sqrt 6) = 3/6 = 0.5.",
              "cos(theta) = 0.5 gives theta = 60 degrees."],
       ans:"60 degrees."}},
  {h:"Planes",p:["A plane is fixed by a point and a normal. The normal form r.n = d says every point on the plane has the same projection along the normal, which is why d is the distance from the origin when n is a unit vector.","The angle between a line and a plane is measured against the normal, so use the sine of the angle between the direction vector and the normal, not the cosine."],
   f:["Plane through (x1,y1,z1) with normal (a,b,c): a(x-x1)+b(y-y1)+c(z-z1)=0","Plane intercept form: x/a + y/b + z/c = 1","Distance between parallel planes = |d1-d2|/|n|"]}
 ]},
x12m12:{
 intro:"Linear Programming is a graphical chapter and one of the easiest full-mark questions in the paper. Draw the feasible region, test the corners, state the answer.",
 objectives:["Formulate an LPP from a word problem","Draw the feasible region and find its corner points","Apply the corner point theorem","Recognise bounded and unbounded regions"],
 formulas:["Objective: maximise or minimise Z = ax + by","Corner point theorem: the optimum lies at a corner of the feasible region","Feasible region = points satisfying every constraint and the non-negativity conditions","Bounded region always has an optimum at a corner"],
 sections:[
  {h:"Setting up and solving",p:["Name the variables, write the objective, write every constraint as an inequality, add non-negativity, then graph. Shade the feasible region, not the excluded one.","Evaluate Z at each corner. The largest value is the maximum and the smallest is the minimum. If the region is unbounded, check whether the value can be improved by moving along the open direction."],
   ex:{q:"Maximise Z = 3x + 2y subject to x + y <= 4, x <= 2, x >= 0, y >= 0.",
       steps:["Corners come from the intersection of the constraint lines with the axes and with each other.",
              "(0,0): Z = 0.",
              "(2,0): Z = 6.",
              "(2,2) from x = 2 and x + y = 4: Z = 6 + 4 = 10.",
              "(0,4): Z = 8.",
              "The largest is 10, at (2,2)."],
       ans:"Maximum Z = 10 at x = 2, y = 2."},
   note:"Write the corner points in a small table with their Z values. The examiner is looking for that table, and it also stops you losing track under time pressure."},
  {h:"Common traps",p:["A constraint like x + y <= 4 passes through (4,0) and (0,4); plotting it wrongly is the usual reason a whole answer collapses. Check one test point, such as the origin, to decide which side to shade.","If the objective has the same slope as a constraint, the optimum lies along a whole edge, not at one corner. Say so and give both end points."]}
 ]},
x12m13:{
 intro:"Probability is counting plus the three theorems: conditional probability, multiplication rule and Bayes. Bayes questions are worth the most and are the most predictable.",
 objectives:["Use the addition and multiplication rules","Find conditional probability","Apply Bayes' theorem to a word problem","Use a random variable and its mean and variance"],
 formulas:["P(A or B) = P(A) + P(B) - P(A and B)","P(A|B) = P(A and B)/P(B)","P(A and B) = P(A) P(B|A)","Bayes: P(Ai|E) = P(Ai) P(E|Ai) / sum of P(Aj) P(E|Aj)","Mean = sum x P(x), Variance = sum x^2 P(x) - (mean)^2","Binomial: P(r) = nCr p^r q^(n-r)"],
 sections:[
  {h:"Conditional probability and Bayes",p:["Conditional probability narrows the sample space: given B happened, only the part of A inside B counts. Everything else in the chapter is built on that definition.","In a Bayes question, name the mutually exclusive events first (which bag, which machine, which route), then write the probability of the evidence under each, then apply the formula. Writing it as a tree prevents most mistakes."],
   ex:{q:"Bag A has 2 white and 3 red balls, bag B has 4 white and 1 red. A bag is chosen at random and a white ball is drawn. What is the probability it came from bag A?",
       steps:["P(A) = P(B) = 1/2, chosen at random.",
              "P(white | A) = 2/5 and P(white | B) = 4/5.",
              "P(white) = (1/2)(2/5) + (1/2)(4/5) = 1/5 + 2/5 = 3/5.",
              "P(A | white) = (1/2 x 2/5) / (3/5) = (1/5)/(3/5) = 1/3."],
       ans:"1/3."}},
  {h:"Random variables",p:["A random variable assigns a number to each outcome, and its probability distribution lists the values with their probabilities. The probabilities must add to 1, which is a quick check on your table.","For a binomial setting there are a fixed number of independent trials, two outcomes and a constant probability; then the formula with nCr applies directly."],
   f:["E(X) = sum x p(x)","Var(X) = E(X^2) - (E(X))^2","Binomial mean = np, variance = npq"]}
 ]}
});
Object.assign(NOTES,{
x11p1:{
 intro:"Physical World is a short opening chapter with no numericals and, on the AHSEC list, no marks of its own. Read it once: it is the vocabulary for the rest of the year.",
 objectives:["Say what physics studies and how it relates to technology","Name the four fundamental forces in order of strength","Distinguish macroscopic from microscopic domains"],
 sections:[
  {h:"What the chapter says",p:["Physics studies matter, energy and the laws that connect them, from the scale of quarks to the scale of the universe. The chapter sets out that range and shows how technology and physics feed each other.","There are four fundamental forces. Strong nuclear is the strongest but acts over about a fermi; electromagnetic is next and is the one behind almost everything in chemistry and everyday life; weak nuclear drives beta decay; gravity is by far the weakest but dominates on large scales because it never cancels."],
   list:["Strong > electromagnetic > weak > gravitational, in that order of strength","Gravity is always attractive; the others can attract or repel","Unification: electromagnetic and weak are now described together"]}
 ]},
x11p2:{
 intro:"Units and Measurements is small but it is examined: dimensions, significant figures and errors. The dimensional check is the fastest way to catch a wrong formula in any other chapter.",
 objectives:["Write SI units and their dimensions","Check an equation dimensionally and convert units","Count significant figures correctly","Combine errors in sums, products and powers"],
 formulas:["Dimensions: [M], [L], [T] and combinations","v = u + at: [L T^-1] = [L T^-1] + [L T^-2][T]","Error in a sum: absolute errors add","Error in a product or quotient: relative errors add","Error in a power: relative error times the power"],
 sections:[
  {h:"Dimensions",p:["Every physical quantity can be written in terms of mass, length, time, and where needed current, temperature, amount and luminous intensity. A correct equation must have the same dimensions on both sides.","Dimensional analysis cannot tell you a dimensionless constant, such as the 2 in kinetic energy or the 4 pi in a field formula. That is its one real limitation, and examiners ask about it."],
   ex:{q:"Show that the equation v = u + at is dimensionally correct.",
       steps:["Left side: v is velocity, so [L T^-1].",
              "Right side, first term: u is velocity, so [L T^-1].",
              "Second term: a is [L T^-2] and t is [T], so at is [L T^-2][T] = [L T^-1].",
              "Both terms on the right have the dimension of velocity, so the equation is consistent.",
              "This check cannot confirm the equation is right, only that it is not obviously wrong."],
       ans:"Both sides reduce to [L T^-1], so the equation passes the dimensional test."}},
  {h:"Significant figures and errors",p:["In a measurement, the significant figures show the precision of the instrument. In a calculation, keep the smallest number of significant figures present in the data.","Absolute errors add when quantities are added or subtracted; relative errors add when they are multiplied or divided; and a power multiplies the relative error."],
   f:["1 N = 10^5 dyne","1 J = 10^7 erg","Percentage error = (absolute error / measured value) x 100"]}
 ]},
x11p3:{
 intro:"Motion in a Straight Line is the base of mechanics: the three equations of motion, graphs, and the difference between average and instantaneous.",
 objectives:["Use the three equations of motion","Read and draw position, velocity and acceleration graphs","Distinguish distance from displacement","Handle free fall with g"],
 formulas:["v = u + at","s = ut + (1/2) a t^2","v^2 = u^2 + 2as","Average velocity = total displacement / total time","For free fall, take a = -g if upward is positive"],
 sections:[
  {h:"The three equations",p:["These equations hold only for constant acceleration. If the acceleration changes, split the motion into parts and apply them to each part separately.","Choose a positive direction at the start and keep it. Almost every sign error in this chapter comes from changing the convention halfway through."],
   deriv:["Start from a = dv/dt, which for constant a gives dv = a dt.",
          "Integrate from u to v and 0 to t: v - u = at, so v = u + at.",
          "Now use v = ds/dt and substitute: ds = (u + at) dt.",
          "Integrate from 0 to s and 0 to t: s = ut + (1/2) a t^2.",
          "Eliminate t using t = (v - u)/a in the second equation: s = u(v-u)/a + (1/2)a (v-u)^2/a^2.",
          "Simplify: 2as = v^2 - u^2, so v^2 = u^2 + 2as."],
   ex:{q:"A car at 20 m/s brakes and stops in 40 m. Find the deceleration and the time taken.",
       steps:["Take the direction of motion as positive: u = 20, v = 0, s = 40.",
              "v^2 = u^2 + 2as gives 0 = 400 + 2a(40), so 80a = -400.",
              "a = -5 m/s^2, so the deceleration is 5 m/s^2.",
              "v = u + at gives 0 = 20 - 5t, so t = 4 s."],
       ans:"Deceleration 5 m/s^2 and the car stops in 4 seconds."}},
  {h:"Graphs",p:["On a position-time graph the slope is velocity; on a velocity-time graph the slope is acceleration and the area under it is displacement. That one sentence answers most graph questions.","A negative slope means motion in the negative direction, not slowing down. Slowing down is when velocity and acceleration have opposite signs."]}
 ]},
x11p4:{
 intro:"Motion in a Plane brings in vectors and projectiles. Learn the two independent directions, and projectiles become one-dimensional problems twice over.",
 objectives:["Add and resolve vectors","Handle relative velocity","Solve projectile motion for range, height and time of flight","Use uniform circular motion relations"],
 formulas:["R = sqrt(A^2 + B^2 + 2AB cos(theta))","Projectile: T = 2u sin(theta)/g, H = u^2 sin^2(theta)/(2g), R = u^2 sin(2 theta)/g","Circular motion: a = v^2/r, angular speed omega = v/r","Relative velocity: v(AB) = v(A) - v(B)"],
 sections:[
  {h:"Vectors",p:["Resolve every vector into components first. Components along x add only to components along x, and the same for y, so a two-dimensional problem becomes two one-dimensional ones.","For relative velocity, subtract the observer's velocity from the object's. That is why rain appears slanted when you run, and why the river problem needs the current subtracted."]},
  {h:"Projectiles",p:["Horizontally there is no acceleration, so the horizontal velocity stays constant. Vertically the acceleration is g downwards, so the vertical motion is exactly the free-fall problem from the previous chapter.","The path is a parabola, the time of flight depends only on the vertical component, and the range is maximum at 45 degrees."],
   deriv:["Take u at angle theta above the horizontal, so ux = u cos(theta) and uy = u sin(theta).",
          "Vertical: the time to return to the ground is t = 2 u sin(theta)/g, because the vertical velocity reverses.",
          "Horizontal: range R = ux t = u cos(theta) x 2 u sin(theta)/g.",
          "Use 2 sin(theta) cos(theta) = sin(2 theta): R = u^2 sin(2 theta)/g.",
          "Maximum height comes from vy = 0: H = u^2 sin^2(theta)/(2g)."],
   ex:{q:"A ball is thrown at 20 m/s at 30 degrees to the horizontal. Find the range and maximum height. Take g = 9.8 m/s^2.",
       steps:["Range R = u^2 sin(2 theta)/g = 400 x sin 60 / 9.8.",
              "sin 60 = 0.866, so numerator = 346.4.",
              "R = 346.4 / 9.8 = 35.3 m.",
              "Height H = u^2 sin^2(theta)/(2g) = 400 x 0.25 / 19.6.",
              "H = 100 / 19.6 = 5.1 m."],
       ans:"Range about 35.3 m and maximum height about 5.1 m."}}
 ]},
x11p5:{
 intro:"Laws of Motion is Newton's three laws, friction and circular motion. Nearly every question is a free-body diagram with forces resolved.",
 objectives:["Apply Newton's second law to a system","Draw and use free-body diagrams","Handle static and kinetic friction","Analyse motion on an inclined plane and in a lift"],
 formulas:["F = ma","Friction: f(max) = mu N, kinetic f = mu(k) N","Incline: component down the slope = mg sin(theta), normal = mg cos(theta)","Lift: apparent weight = m(g + a) going up, m(g - a) going down","Impulse = F t = change in momentum"],
 sections:[
  {h:"Newton's laws",p:["The first law says a body keeps its velocity unless a net force acts, which is why a passenger lurches forward when a bus stops. The second law quantifies that: net force equals mass times acceleration. The third says forces come in pairs on different bodies.","Always draw the free-body diagram before writing equations. Mark weight, normal reaction, tension, friction and any applied force, then resolve along the direction of motion."],
   ex:{q:"A 10 kg block on a horizontal floor is pushed with 30 N. The coefficient of kinetic friction is 0.2. Find the acceleration. Take g = 10 m/s^2.",
       steps:["Normal reaction N = mg = 10 x 10 = 100 N.",
              "Friction f = mu N = 0.2 x 100 = 20 N, opposing the motion.",
              "Net force = 30 - 20 = 10 N.",
              "a = F/m = 10/10 = 1 m/s^2."],
       ans:"a = 1 m/s^2 in the direction of the push."}},
  {h:"Circular motion",p:["For motion in a circle the net inward force provides the centripetal acceleration v^2/r. On a banked road that force comes from the horizontal component of the normal reaction; with friction, from friction too.","In a vertical circle the speed changes and the tension is largest at the bottom. The minimum speed at the top for a string is sqrt(gr), because gravity alone must supply the centripetal force."],
   f:["Centripetal force = m v^2/r","Banking without friction: tan(theta) = v^2/(rg)","Vertical circle at the top: v^2 >= rg"]}
 ]}
});
Object.assign(NOTES,{
x11p6:{
 intro:"Work, Energy and Power is the shortest route through mechanics problems that would be painful with forces. Learn the work-energy theorem and use conservation wherever friction is absent.",
 objectives:["Compute work done by a constant and a variable force","Apply the work-energy theorem","Use conservation of mechanical energy","Compute power and efficiency"],
 formulas:["W = F s cos(theta)","Work-energy theorem: W(net) = change in KE","KE = (1/2) m v^2, PE = m g h","Spring PE = (1/2) k x^2","Power P = W/t = F v","For a collision: momentum always conserved, kinetic energy only in elastic ones"],
 sections:[
  {h:"Work and energy",p:["Work is force times displacement along the force. A force perpendicular to the motion, such as the normal reaction on a level floor, does no work at all.","The work-energy theorem says the net work equals the change in kinetic energy, whatever the forces were. It is often the fastest way to find a speed without touching time."],
   ex:{q:"A 2 kg block is pushed from rest to 10 m/s across a rough floor by a 60 N force over 10 m, with 20 J lost to friction. Find the final kinetic energy and check the speed.",
       steps:["Work by the applied force: 60 x 10 = 600 J.",
              "Friction removes 20 J, so net work = 580 J.",
              "By the theorem, KE = 580 J.",
              "Check: (1/2)(2)v^2 = 580 gives v^2 = 580, so v = 24.1 m/s."],
       ans:"KE = 580 J and the speed is about 24.1 m/s."}},
  {h:"Conservation and power",p:["If only conservative forces act, mechanical energy is constant. That means you can compare two points without knowing the path or the time.","Power is the rate of doing work. A machine's rating is its power, not its force, which is why a more powerful engine climbs the same hill faster rather than pushing harder."],
   f:["P = F v for a constant force","1 horsepower = 746 W","Elastic collision: kinetic energy and momentum both conserved"]}
 ]},
x11p7:{
 intro:"System of Particles and Rotational Motion is the longest mechanics chapter of Class 11. Learn the moment of inertia values and the torque equations, then treat rotation exactly like translation.",
 objectives:["Find the centre of mass of simple systems","Compute torque and angular momentum","Use the rotational analogues of F = ma and KE","Apply conservation of angular momentum"],
 formulas:["Centre of mass: X = sum(m x)/sum(m)","Torque tau = r F sin(theta) = I alpha","Angular momentum L = I omega","Rotational KE = (1/2) I omega^2","I(disc) = MR^2/2, I(ring) = MR^2, I(rod about centre) = ML^2/12, I(sphere) = 2MR^2/5","Rolling: v = omega R, total KE = (1/2)mv^2 + (1/2)I omega^2"],
 sections:[
  {h:"Centre of mass and torque",p:["The centre of mass moves as if all the mass and all the external forces acted there. That is why a thrown spanner spins about its centre of mass while the centre itself follows a parabola.","Torque is the rotational equivalent of force, and it depends on the perpendicular distance from the axis. A force through the axis produces no rotation however large it is."],
   ex:{q:"A disc of mass 2 kg and radius 0.5 m spins about its centre. A torque of 10 N m acts on it. Find its angular acceleration.",
       steps:["I for a disc about its centre = MR^2/2 = 2 x 0.25 / 2 = 0.25 kg m^2.",
              "tau = I alpha gives 10 = 0.25 alpha.",
              "alpha = 40 rad/s^2."],
       ans:"alpha = 40 rad/s^2."}},
  {h:"Angular momentum",p:["With no external torque, angular momentum is conserved. A skater pulling in their arms spins faster because I falls and omega rises to keep L the same.","Rolling without slipping links the two motions: the contact point is instantaneously at rest, and v = omega R. The kinetic energy then has both a translational and a rotational part."],
   f:["L = I omega, conserved when net torque is zero","Rolling body: fraction of KE that is rotational depends on the shape","A ring rolls slower down a slope than a disc, and a disc slower than a sphere"]}
 ]},
x11p8:{
 intro:"Gravitation is one law plus its consequences: orbits, escape speed, and how g changes with height and depth.",
 objectives:["State and use Newton's law of gravitation","Find g at height, depth and latitude","Compute orbital velocity and escape velocity","Use Kepler's laws"],
 formulas:["F = G m1 m2 / r^2","g = GM/R^2","g at height h = g (R/(R+h))^2, at depth d = g(1 - d/R)","Orbital velocity v = sqrt(GM/r) = sqrt(gR) near the surface, about 7.9 km/s","Escape velocity = sqrt(2GM/R) = sqrt(2) x orbital, about 11.2 km/s","Kepler: T^2 proportional to r^3"],
 sections:[
  {h:"The inverse square law",p:["Every pair of masses attracts with a force proportional to both masses and falling as the square of the distance. The constant G is tiny, which is why the force only matters when one mass is astronomical.","Inside a uniform sphere the force falls linearly with distance from the centre, because only the mass inside the radius counts. That is why g decreases with depth as well as with height."],
   ex:{q:"Find g at a height equal to half the Earth's radius, taking g at the surface as 9.8 m/s^2.",
       steps:["g' = g (R/(R+h))^2 with h = R/2, so R+h = 1.5R.",
              "g' = 9.8 x (1/1.5)^2 = 9.8 / 2.25.",
              "g' = 4.36."],
       ans:"g' = 4.4 m/s^2, about 44 percent of the surface value."}},
  {h:"Orbits and escape",p:["A satellite stays in orbit because the gravitational force provides exactly the centripetal force needed. Set the two equal and the mass of the satellite cancels, so the orbital speed depends only on the central mass and the radius.","Escape velocity is the speed at which the kinetic energy just pays for the potential well. It is sqrt(2) times the orbital speed at the same radius, and it does not depend on the direction of launch."],
   deriv:["For a circular orbit: GMm/r^2 = m v^2/r.",
          "Cancel m and one r: v^2 = GM/r, so v = sqrt(GM/r).",
          "At the surface r = R and GM = gR^2, giving v = sqrt(gR).",
          "For escape, total energy must reach zero: (1/2) m v^2 - GMm/R = 0.",
          "So v(escape) = sqrt(2GM/R) = sqrt(2) x v(orbital)."]}
 ]},
x11p9:{
 intro:"Mechanical Properties of Solids is short and formula-driven: stress, strain, the three moduli, and the stress-strain curve.",
 objectives:["Compute stress, strain and Young's modulus","Read the stress-strain graph and name its points","Use the elastic potential energy formula","Explain why a beam or a bridge is shaped as it is"],
 formulas:["Stress = F/A, strain = change in length / original length","Young's modulus Y = stress/strain","Bulk modulus B = -P/(change in V / V)","Shear modulus = shear stress/shear strain","Elastic PE per unit volume = (1/2) x stress x strain","Elongation of a wire = F L /(A Y)"],
 sections:[
  {h:"Stress and strain",p:["Stress is force per unit area and strain is the fractional change in shape. Within the proportional limit they are proportional, and the constant is the modulus.","The stress-strain curve rises linearly to the proportional limit, then yields, then reaches the ultimate strength and finally breaks. Ductile materials have a long plastic region; brittle ones snap almost at the end of the straight part."],
   ex:{q:"A steel wire 2 m long and 1 mm^2 in cross-section hangs a 100 N load. Young's modulus is 2 x 10^11 Pa. Find the stress, the strain and the elongation.",
       steps:["Area = 1 mm^2 = 1e-6 m^2.",
              "Stress = F/A = 100 / 1e-6 = 1e8 Pa.",
              "Strain = stress/Y = 1e8 / 2e11 = 5e-4.",
              "Elongation = strain x original length = 5e-4 x 2 = 1e-3 m."],
       ans:"Stress 1e8 Pa, strain 5e-4, elongation 1 mm."}},
  {h:"Where it is used",p:["A beam under load sags; the amount depends on the material's modulus, the length cubed and the depth cubed. That is why a ruler bends easily face-on and hardly at all edge-on.","Concrete is strong in compression and weak in tension, so steel rods are put where the tension will be. That is the whole idea of reinforced concrete."]}
 ]}
});
Object.assign(NOTES,{
x11p10:{
 intro:"Mechanical Properties of Fluids is pressure, buoyancy, flow and surface tension. Bernoulli and the continuity equation carry most of the marks.",
 objectives:["Use pressure and Pascal's law","Apply Archimedes' principle","Use the continuity equation and Bernoulli's theorem","Handle surface tension and capillary rise"],
 formulas:["P = F/A, P = P0 + rho g h","Buoyant force = weight of displaced fluid","Continuity: A1 v1 = A2 v2","Bernoulli: P + (1/2) rho v^2 + rho g h = constant","Capillary rise h = 2T cos(theta)/(rho g r)","Excess pressure in a bubble = 4T/r, in a drop = 2T/r"],
 sections:[
  {h:"Pressure and buoyancy",p:["Pressure in a fluid depends on depth only, not on the shape of the container. That is why a narrow tube and a wide tank at the same depth have the same pressure.","A body floats when the buoyant force equals its weight, which means the fraction submerged equals the ratio of its density to the fluid's. An iron ship floats because its overall density is low, not the iron's."]},
  {h:"Flow and Bernoulli",p:["For an incompressible fluid the same volume passes every section each second, so a narrow section has faster flow. That is the continuity equation.","Bernoulli's theorem is energy conservation per unit volume. Where the fluid speeds up, the pressure falls, which is how an aerofoil lifts and how a spray works."],
   deriv:["Consider a tube of varying cross-section with flow from section 1 to section 2.",
          "Work done by the pressure at section 1 is P1 A1 x1, and against it at section 2 is P2 A2 x2.",
          "The change in kinetic energy is (1/2) rho V (v2^2 - v1^2) and the change in potential energy is rho V g (h2 - h1), for the same volume V.",
          "Set work done equal to the change in mechanical energy and divide by V.",
          "Result: P1 + (1/2) rho v1^2 + rho g h1 = P2 + (1/2) rho v2^2 + rho g h2."],
   ex:{q:"Water flows at 2 m/s through a pipe of area 4 cm^2 and narrows to 1 cm^2. Find the speed in the narrow part.",
       steps:["Continuity: A1 v1 = A2 v2.",
              "4 cm^2 x 2 m/s = 1 cm^2 x v2.",
              "v2 = 8 m/s.",
              "Check: the area fell by 4, so the speed rises by 4, which is consistent."],
       ans:"v2 = 8 m/s."}},
  {h:"Surface tension",p:["Surface tension makes a liquid surface behave like a stretched sheet, which is why small drops are spherical and insects can walk on water.","In a thin tube the liquid rises until the upward surface-tension force balances the weight of the column. A narrower tube gives a higher rise, which is why a paper towel draws water up."]}
 ]},
x11p11:{
 intro:"Thermal Properties of Matter is expansion, calorimetry and heat transfer. The formulas are simple; the marks come from using the right specific heat or latent heat.",
 objectives:["Compute linear, area and volume expansion","Use calorimetry with specific and latent heat","Apply Newton's law of cooling","Compare conduction, convection and radiation"],
 formulas:["Change in length = L alpha (change in T), area uses 2 alpha, volume uses 3 alpha","Q = m c (change in T)","Q = m L for a phase change","Conduction rate = k A (T1 - T2)/L","Stefan: power = e sigma A T^4","Newton cooling: rate proportional to (T - Ts)"],
 sections:[
  {h:"Expansion",p:["Solids expand on heating because the average separation of atoms grows. The coefficients for area and volume are twice and three times the linear one for an isotropic solid, which is a standard one-mark question.","Water is the famous exception: it contracts from 0 to 4 degrees and then expands, so ice floats and a lake freezes from the top."],
   ex:{q:"A steel rail is 10 m long at 20 degrees. Find its length at 50 degrees. Take alpha = 1.2e-5 per degree.",
       steps:["Change in temperature = 30 degrees.",
              "Change in length = L alpha (change in T) = 10 x 1.2e-5 x 30.",
              "Change = 3.6e-3 m.",
              "New length = 10 + 0.0036 = 10.0036 m."],
       ans:"It grows by 3.6 mm, which is why rails are laid with gaps."}},
  {h:"Calorimetry and heat transfer",p:["Heat lost by the hot body equals heat gained by the cold one, provided no heat escapes. Add a latent heat term whenever the phase changes, and remember the temperature stays constant during melting.","Conduction needs a medium and depends on the temperature gradient; convection moves the medium itself; radiation needs nothing and travels at the speed of light."],
   f:["For water, c = 4186 J/kg K and L(fusion) = 3.34e5 J/kg","Good conductors: metals; insulators: wood, air, wool"]}
 ]},
x11p12:{
 intro:"Thermodynamics for Class 11 is the first law, the processes and the Carnot engine. Learn the sign convention and the four processes, and the rest follows.",
 objectives:["State and apply the first law","Describe isothermal, adiabatic, isobaric and isochoric processes","Compute work done in each process","Find the efficiency of a Carnot engine"],
 formulas:["First law: Q = change in U + W","Work at constant pressure = P (change in V)","Isothermal work = n R T ln(V2/V1)","Adiabatic: P V^gamma = constant","Carnot efficiency = 1 - T2/T1, temperatures in kelvin","Second law: no engine can be more efficient than Carnot between the same two temperatures"],
 sections:[
  {h:"The first law",p:["Heat added to a system either raises its internal energy or does work by it. Sign convention matters: heat in is positive, work done by the system is positive.","Internal energy depends only on temperature for an ideal gas, so an isothermal process has no change in internal energy and all the heat becomes work."],
   ex:{q:"A Carnot engine works between 500 K and 300 K. Find its efficiency and the work done if it takes 1000 J from the hot reservoir.",
       steps:["Efficiency = 1 - T2/T1 = 1 - 300/500.",
              "Efficiency = 1 - 0.6 = 0.4, that is 40 percent.",
              "Work = efficiency x heat in = 0.4 x 1000.",
              "Work = 400 J, and 600 J is rejected to the cold reservoir."],
       ans:"40 percent efficiency and 400 J of work."}},
  {h:"The processes",p:["Isochoric: volume fixed, so no work, and all heat changes internal energy. Isobaric: pressure fixed, so work is P times the volume change. Isothermal: temperature fixed, so internal energy is fixed. Adiabatic: no heat exchange, so work comes out of internal energy and the gas cools.","On a P-V diagram the work done is the area under the curve, and a cycle encloses an area equal to the net work."],
   note:"Adiabatic curves are steeper than isothermal ones on a P-V diagram, because gamma is greater than 1. Sketching both correctly answers several questions at once."}
 ]},
x11p13:{
 intro:"Kinetic Theory explains gas laws from molecular motion. The pressure formula, the rms speed and the degrees of freedom are the marks.",
 objectives:["Derive pressure from molecular collisions","Use the rms, average and most probable speeds","State the law of equipartition of energy","Compute specific heats of gases"],
 formulas:["P V = (1/3) m N v(rms)^2","v(rms) = sqrt(3 R T / M)","Mean KE per molecule = (3/2) k T","Equipartition: (1/2) k T per degree of freedom","Cv = (f/2) R, Cp = Cv + R, gamma = 1 + 2/f","Mean free path = 1/(sqrt(2) pi n d^2)"],
 sections:[
  {h:"Pressure from molecules",p:["Gas pressure is the average force per unit area from molecules hitting the wall. Each collision reverses a small momentum, and many collisions per second add up to a steady pressure.","The result contains v(rms)^2, the mean of the squared speed, not the mean speed. For a Maxwell distribution the rms speed is the largest of the three averages."],
   deriv:["Take a cubical box of side L with N molecules of mass m, moving randomly.",
          "A molecule hitting a wall reverses its velocity component, changing momentum by 2 m vx. Time between hits on the same wall is 2L/vx.",
          "Force from one molecule = change in momentum / time = m vx^2/L.",
          "Sum over all molecules and divide by area L^2: P = (m/L^3) sum vx^2 = (m N/3V) v(rms)^2, since the three directions share the motion equally.",
          "So P V = (1/3) m N v(rms)^2, and comparing with P V = N k T gives v(rms) = sqrt(3kT/m)."],
   ex:{q:"Find the rms speed of oxygen molecules at 300 K. Take M = 0.032 kg/mol and R = 8.314.",
       steps:["v(rms) = sqrt(3 R T / M).",
              "3 R T = 3 x 8.314 x 300 = 7483.",
              "Divide by M: 7483 / 0.032 = 233,800.",
              "Square root: about 483 m/s."],
       ans:"v(rms) is about 480 m/s, roughly the speed of a rifle bullet."}},
  {h:"Degrees of freedom",p:["A monatomic gas has three translational degrees of freedom, so Cv = 3R/2 and gamma = 5/3. A diatomic gas adds two rotational ones at ordinary temperature, so Cv = 5R/2 and gamma = 7/5.","At high temperature a diatomic gas also vibrates, which adds two more and drops gamma towards 9/7. That is why gamma is measured at a stated temperature."]}
 ]},
x11p14:{
 intro:"Oscillations is simple harmonic motion: the defining condition, the equations, energy, and the pendulum. Recognise SHM by the form of the force.",
 objectives:["Write the equation of SHM and identify it","Relate displacement, velocity and acceleration","Find the time period of a spring and a pendulum","Use energy in SHM"],
 formulas:["a = -omega^2 x is the defining condition","x = A sin(omega t + phi), v = A omega cos(...), a = -omega^2 x","v(max) = A omega, a(max) = A omega^2","Spring: T = 2 pi sqrt(m/k)","Pendulum: T = 2 pi sqrt(L/g)","E = (1/2) k A^2"],
 sections:[
  {h:"The defining condition",p:["Motion is simple harmonic when the restoring force is proportional to the displacement and directed towards the mean position. That gives a = -omega^2 x, and everything else in the chapter follows from it.","Velocity is maximum at the mean position and zero at the extremes; acceleration is the reverse. That is why a pendulum bob pauses at the ends of its swing."],
   ex:{q:"A 0.5 kg mass hangs on a spring of stiffness 50 N/m. Find the time period and the maximum speed if the amplitude is 4 cm.",
       steps:["T = 2 pi sqrt(m/k) = 2 pi sqrt(0.5/50).",
              "0.5/50 = 0.01, and its square root is 0.1.",
              "T = 2 pi x 0.1 = 0.628 s.",
              "omega = 2 pi/T = 10 rad/s.",
              "v(max) = A omega = 0.04 x 10 = 0.4 m/s."],
       ans:"T = 0.63 s and v(max) = 0.4 m/s."}},
  {h:"Energy and the pendulum",p:["In SHM the energy shifts between kinetic and potential twice each cycle, and the total stays constant if damping is ignored. At the extremes it is all potential; at the mean position it is all kinetic.","A simple pendulum is simple harmonic only for small angles, where sin(theta) is close to theta. That approximation is why the period does not depend on amplitude for small swings."],
   f:["E(total) = (1/2) m omega^2 A^2","Pendulum period does not depend on mass","Damping reduces amplitude exponentially, not the period much"]}
 ]},
x11p15:{
 intro:"Waves is the last Class 11 chapter and one of the most examined: the wave equation, superposition, standing waves and beats.",
 objectives:["Write and use the wave equation","Distinguish transverse from longitudinal waves","Apply superposition for standing waves and beats","Use the modes of a stretched string and an open pipe"],
 formulas:["v = f lambda","Wave on a string: v = sqrt(T/mu)","Progressive wave: y = A sin(kx - omega t)","Standing wave on a string: lambda = 2L/n, f = n v/(2L)","Open pipe: f = n v/(2L); closed pipe: f = (2n-1) v/(4L)","Beat frequency = |f1 - f2|"],
 sections:[
  {h:"Progressive waves",p:["A wave carries energy without carrying matter. In a transverse wave the particles move perpendicular to the direction of travel; in a longitudinal wave they move along it.","The speed of a wave on a string depends on tension and mass per unit length, not on frequency. Changing the frequency changes the wavelength, not the speed."],
   ex:{q:"A string of mass per unit length 0.01 kg/m is under 100 N tension. Find the wave speed and the fundamental frequency if the string is 2 m long.",
       steps:["v = sqrt(T/mu) = sqrt(100/0.01) = sqrt(10000).",
              "v = 100 m/s.",
              "Fundamental: f = v/(2L) = 100/4.",
              "f = 25 Hz."],
       ans:"v = 100 m/s and the fundamental is 25 Hz."}},
  {h:"Superposition",p:["Two waves passing through each other add. If they travel in opposite directions with the same frequency, they form a standing wave with nodes and antinodes, and the distance between neighbouring nodes is half a wavelength.","If two waves of slightly different frequency travel in the same direction, the amplitude rises and falls at the beat frequency, which is the difference of the two frequencies."],
   f:["Node spacing = lambda/2","String fixed at both ends: all harmonics present","Closed pipe: only odd harmonics","Resonance occurs when the driving frequency matches a natural frequency"]}
 ]}
});
Object.assign(NOTES,{
x11c1:{
 intro:"Some Basic Concepts of Chemistry is the mole. Everything later depends on being able to move between grams, moles, particles and litres of gas without hesitating.",
 objectives:["Convert between mass, moles and number of particles","Find empirical and molecular formulas","Use molarity and molality","Identify the limiting reagent"],
 formulas:["moles = mass / molar mass","1 mol = 6.022e23 particles","At STP, 1 mol of gas = 22.4 L","Molarity = moles of solute / litres of solution","Molality = moles of solute / kg of solvent","Mass percent = (mass of component / total mass) x 100"],
 sections:[
  {h:"The mole",p:["A mole is a counting unit, not a mass. One mole of any substance holds 6.022e23 particles, and its mass in grams equals its molar mass.","Balanced equations work in moles, so convert every given mass to moles first, then use the coefficients, then convert back if the answer needs grams."],
   ex:{q:"4.0 g of NaOH is dissolved to make 500 mL of solution. Find the molarity. Take molar mass 40 g/mol.",
       steps:["Moles of NaOH = 4.0/40 = 0.1 mol.",
              "Volume = 500 mL = 0.5 L.",
              "Molarity = 0.1/0.5 = 0.2.",
              "Units: mol per litre."],
       ans:"0.2 M."}},
  {h:"Formulas and limiting reagent",p:["The empirical formula is the simplest whole-number ratio; the molecular formula is a whole multiple of it, found by dividing the molar mass by the empirical formula mass.","The limiting reagent is the one that runs out first. Divide the moles of each reactant by its coefficient and the smallest quotient is the limiting one; the product amount comes from it."]}
 ]},
x11c2:{
 intro:"Structure of Atom moves from Bohr to quantum numbers and orbitals. Learn the filling rules and the shapes, and the numericals are photon energy and wavelength.",
 objectives:["Use Bohr's model for hydrogen","Assign the four quantum numbers","Apply the Aufbau principle, Pauli exclusion and Hund's rule","Write electronic configurations including chromium and copper"],
 formulas:["E = h nu = hc/lambda","E(n) = -13.6 Z^2/n^2 eV","lambda = h/(mv)","n, l, m, s: n = 1,2,3; l = 0 to n-1; m = -l to +l; s = +1/2 or -1/2","Maximum electrons in a shell = 2n^2"],
 sections:[
  {h:"Quantum numbers and orbitals",p:["Four numbers describe an electron completely: n the shell, l the subshell shape, m the orientation and s the spin. No two electrons in an atom share all four, which is the Pauli principle.","An orbital holds at most two electrons. The 3d subshell has five orbitals and holds ten electrons; the 4f has seven and holds fourteen."],
   ex:{q:"How many orbitals and how many electrons are there in the n = 3 shell?",
       steps:["For n = 3, l can be 0, 1 or 2, which are the 3s, 3p and 3d subshells.",
              "3s has 1 orbital, 3p has 3, 3d has 5, so 1 + 3 + 5 = 9 orbitals.",
              "Each orbital holds 2 electrons, so 9 x 2 = 18.",
              "Check with 2n^2 = 2 x 9 = 18, which agrees."],
       ans:"9 orbitals and 18 electrons."}},
  {h:"Filling rules",p:["Fill orbitals in order of increasing energy, following the (n + l) rule, and put one electron in each degenerate orbital before pairing, which is Hund's rule.","Chromium and copper break the pattern because a half-filled or full d subshell is more stable: Cr is 3d5 4s1 and Cu is 3d10 4s1."]}
 ]},
x11c3:{
 intro:"Classification of Elements and Periodicity is trends, explained. Learn the direction of each trend and one reason for it.",
 objectives:["Explain the modern periodic law","Predict atomic and ionic radius trends","Order ionisation enthalpy and electronegativity","Name the anomalies"],
 formulas:["Atomic radius falls across a period, rises down a group","Ionisation enthalpy rises across, falls down","Electron gain enthalpy is most negative for chlorine, not fluorine","Electronegativity: F > O > N > Cl"],
 sections:[
  {h:"Trends and reasons",p:["Across a period the nuclear charge rises while electrons enter the same shell, so the pull increases and the radius falls. Down a group a new shell is added, so the radius rises despite the larger charge.","Ionisation enthalpy follows the radius in reverse, with two dips: from Be to B because the 2p electron is shielded by 2s, and from N to O because of the paired electron repulsion in oxygen."],
   list:["Radius: Li > Be > B > C > N > O > F across period 2","Fluorine has less negative electron gain enthalpy than chlorine because its small size causes electron repulsion","Noble gases have the highest ionisation enthalpy in each period"]},
  {h:"Anomalies worth naming",p:["Fluorine's small size packs its electrons tightly, so adding one more is less favourable than in chlorine. Similarly, the second ionisation enthalpy of an alkali metal is enormous because it breaks a noble gas core.","Diagonal relationship: Li resembles Mg and Be resembles Al, because their charge to size ratios are similar."]}
 ]},
x11c4:{
 intro:"Chemical Bonding and Molecular Structure is the biggest inorganic chapter of Class 11: Lewis structures, VSEPR shapes, hybridisation, and molecular orbital theory for the simple diatomics.",
 objectives:["Draw Lewis structures and count lone pairs","Predict shapes with VSEPR","Assign hybridisation","Use bond order from MOT for O2, N2 and their ions"],
 formulas:["Steric number = bonded atoms + lone pairs","2: linear, 3: trigonal planar, 4: tetrahedral, 5: trigonal bipyramidal, 6: octahedral","Lone pair repulsion reduces the bond angle","Bond order = (bonding - antibonding)/2","Dipole moment in debye; a symmetric molecule can have polar bonds but zero moment"],
 sections:[
  {h:"VSEPR and hybridisation",p:["Count the electron pairs around the central atom, then place them as far apart as possible. Lone pairs take more space than bonds, so they squeeze the bond angles: CH4 is 109.5, NH3 is 107 and H2O is 104.5 degrees.","Hybridisation follows the steric number: 2 gives sp, 3 gives sp2, 4 gives sp3, 5 gives sp3d and 6 gives sp3d2."],
   list:["NH3: pyramidal, sp3, one lone pair","H2O: bent, sp3, two lone pairs","SF6: octahedral, sp3d2","PCl5: trigonal bipyramidal, sp3d","BF3: trigonal planar, sp2, zero dipole moment"]},
  {h:"Molecular orbitals",p:["Mixing atomic orbitals gives bonding and antibonding molecular orbitals. Electrons fill them from the bottom, and the bond order tells you how strong the bond is.","Oxygen is the famous case: it has two unpaired electrons in its pi antibonding orbitals, so MOT predicts paramagnetism, which the Lewis structure cannot explain."],
   f:["O2: bond order 2, paramagnetic","N2: bond order 3, diamagnetic, very strong bond","O2- (superoxide): bond order 1.5; O2^2- (peroxide): bond order 1"]}
 ]},
x11c5:{
 intro:"Thermodynamics for Class 11 is state functions, enthalpy, Hess's law and the direction of change. The sign conventions decide everything.",
 objectives:["Use the first law with correct signs","Compute enthalpy changes with Hess's law","Use bond enthalpies","Decide spontaneity with Gibbs energy"],
 formulas:["Change in U = q + w, with w = -P (change in V) for work done by the system","Change in H = change in U + (change in n) R T","Hess: the enthalpy change is the same whatever the route","Change in G = change in H - T (change in S)","Spontaneous when change in G is negative","Entropy rises when a solid melts, a liquid vaporises, or gas moles increase"],
 sections:[
  {h:"Enthalpy and Hess's law",p:["Enthalpy is heat at constant pressure. Exothermic reactions have a negative change in enthalpy, and the reverse reaction has the same magnitude with the opposite sign.","Hess's law works because enthalpy is a state function: you can build the reaction from any steps you like, add the enthalpy changes, and get the same answer."],
   ex:{q:"For a reaction, change in H = 100 kJ and change in S = 100 J/K. Is it spontaneous at 300 K?",
       steps:["Change in G = change in H - T (change in S).",
              "Convert entropy to kJ: 100 J/K = 0.1 kJ/K.",
              "Change in G = 100 - 300 x 0.1 = 100 - 30.",
              "Change in G = 70 kJ, which is positive."],
       ans:"Not spontaneous at 300 K; it would need a temperature above 1000 K."}},
  {h:"Spontaneity",p:["A negative change in Gibbs energy means the process happens on its own. Enthalpy and entropy pull in opposite directions, so temperature decides which wins.","A reaction can be endothermic and still spontaneous if the entropy gain is large enough, which is why ammonium salts dissolve in water and the beaker feels cold."]}
 ]},
x11c6:{
 intro:"Equilibrium covers both physical and chemical equilibrium: the constant, Le Chatelier, and the ionic equilibria of acids, bases and buffers.",
 objectives:["Write Kc and Kp and relate them","Predict shifts with Le Chatelier","Compute pH of strong and weak acids","Use the buffer equation and Ksp"],
 formulas:["Kc = products / reactants, each raised to its coefficient","Kp = Kc (R T)^(change in n)","pH = -log[H+], pOH = -log[OH-], pH + pOH = 14 at 25 C","Ka x Kb = Kw = 1e-14","Buffer: pH = pKa + log([salt]/[acid])","Ksp for a sparingly soluble salt"],
 sections:[
  {h:"Le Chatelier",p:["A system at equilibrium opposes any change. Adding a reactant shifts forward; raising pressure shifts towards fewer gas moles; raising temperature shifts in the endothermic direction; a catalyst changes nothing about the position, only how fast it is reached.","The constant itself changes only with temperature. Concentration and pressure change the position, not K."],
   ex:{q:"Find the pH of 0.01 M HCl and of 0.01 M acetic acid with Ka = 1.8e-5.",
       steps:["HCl is strong, so [H+] = 0.01 M and pH = -log(0.01) = 2.",
              "For acetic acid, [H+] = sqrt(Ka x c) = sqrt(1.8e-5 x 0.01).",
              "1.8e-7 has square root about 4.24e-4.",
              "pH = -log(4.24e-4) = 3.37.",
              "The weak acid is far less acidic at the same concentration."],
       ans:"pH 2 for HCl and pH 3.37 for the acetic acid."}},
  {h:"Ionic equilibrium",p:["Water ionises slightly, giving Kw = 1e-14 at 25 degrees. A buffer resists pH change because it contains both a weak acid and its conjugate base.","The common ion effect explains why a salt is less soluble in a solution that already contains one of its ions."]}
 ]},
x11c7:{
 intro:"Redox Reactions is short: oxidation numbers, identifying what is oxidised, and balancing by the ion-electron method.",
 objectives:["Assign oxidation numbers","Identify oxidation and reduction in a reaction","Balance by the ion-electron method","Classify combination, decomposition and disproportionation"],
 formulas:["Oxidation number rules: O is -2 except in peroxides (-1), H is +1 except in hydrides (-1)","Increase in oxidation number = oxidation = loss of electrons","Sum of oxidation numbers in a neutral compound is zero; in an ion it equals the charge"],
 sections:[
  {h:"Oxidation numbers and balancing",p:["Assign numbers to everything, then compare the two sides. The element whose number rises is oxidised and is the reducing agent; the one whose number falls is reduced.","To balance in acidic medium, add water to balance oxygen and hydrogen ions to balance hydrogen, then balance charge with electrons. In basic medium, add hydroxide to both sides to neutralise the hydrogen ions."],
   rxn:["MnO4- + 8H+ + 5e- -> Mn2+ + 4H2O","Fe2+ -> Fe3+ + e-","Overall: MnO4- + 5Fe2+ + 8H+ -> Mn2+ + 5Fe3+ + 4H2O","Disproportionation: 2H2O2 -> 2H2O + O2, oxygen goes from -1 to -2 and 0"]},
  {h:"Types",p:["Combination, decomposition, displacement and disproportionation are all redox if oxidation numbers change. In disproportionation the same element is both oxidised and reduced, as in chlorine with cold dilute alkali."]}
 ]},
x11c8:{
 intro:"Organic Chemistry: Basic Principles is the vocabulary chapter. Nomenclature, isomerism and the electronic effects decide how the rest of organic chemistry behaves.",
 objectives:["Name compounds by IUPAC rules","Identify chain, position, functional and geometrical isomerism","Explain inductive, resonance and hyperconjugation effects","Order carbocation stability"],
 formulas:["Carbocation stability: tertiary > secondary > primary > methyl","Inductive effect falls with distance","Resonance stabilises by delocalising electrons","Nucleophile donates a pair; electrophile accepts one"],
 sections:[
  {h:"Nomenclature and isomerism",p:["Find the longest chain, number from the end that gives the lowest locants to the principal functional group, then list substituents alphabetically.","Isomers have the same formula but different structures. Structural isomers differ in connectivity; stereoisomers differ only in arrangement, and geometrical isomers arise where rotation is blocked, as at a double bond."],
   list:["Chain isomers: butane and 2-methylpropane","Position isomers: propan-1-ol and propan-2-ol","Functional isomers: ethanol and dimethyl ether","Geometrical: cis and trans but-2-ene"]},
  {h:"Electronic effects",p:["Electron-releasing groups such as alkyl push density towards the rest of the molecule and stabilise carbocations; electron-withdrawing groups such as nitro pull it away.","Resonance spreads charge over several atoms and is stronger than the inductive effect. That is why phenol is acidic and aniline is basic."]}
 ]},
x11c9:{
 intro:"Hydrocarbons is preparation and reactions of alkanes, alkenes, alkynes and benzene. Markovnikov and ozonolysis are the reliable marks.",
 objectives:["Write the main preparations of each family","Apply Markovnikov's rule and peroxide effect","Use ozonolysis to locate a double bond","Describe electrophilic substitution in benzene"],
 formulas:["Alkane: substitution by halogens in UV light","Alkene: addition of H2, X2, HX, water","Markovnikov: H goes to the carbon with more hydrogens","Peroxide effect reverses that for HBr only","Ozonolysis: O3 then Zn/H2O cleaves the double bond into two carbonyls"],
 sections:[
  {h:"Addition reactions",p:["Alkenes are electron-rich and react with electrophiles. The pi bond opens and two new sigma bonds form, which is why addition is the characteristic reaction.","Markovnikov's rule follows from carbocation stability: the more stable carbocation forms first, so the halogen ends up on the more substituted carbon. With HBr and a peroxide the mechanism becomes radical and the product reverses."],
   rxn:["CH2=CH2 + H2 (Ni) -> CH3-CH3","CH2=CH2 + Br2 -> CH2Br-CH2Br (bromine water decolourised)","CH3-CH=CH2 + HBr -> CH3-CHBr-CH3 (Markovnikov)","CH3-CH=CH2 + HBr/peroxide -> CH3-CH2-CH2Br (anti-Markovnikov)"]},
  {h:"Benzene and alkynes",p:["Benzene substitutes rather than adds because its delocalised ring would be destroyed by addition. The typical reactions are nitration, sulphonation, halogenation and Friedel-Crafts alkylation, all with an electrophile generated in situ.","Alkynes add twice, and with water and mercury(II) sulphate they give a ketone, not an alcohol, which is the standard exception."],
   rxn:["Benzene + HNO3/H2SO4 -> nitrobenzene","Benzene + Cl2/AlCl3 -> chlorobenzene","CH3-C#CH + H2O/HgSO4 -> CH3-CO-CH3","Terminal alkyne + ammoniacal AgNO3 -> white precipitate (test)"]}
 ]}
});

/* Derivation steps as typeset maths with the reason for each step. */
(function(){
 const put=(id,re,steps)=>{const n=NOTES[id];if(!n)return;const s=(n.sections||[]).find(x=>x.deriv)||(n.sections||[]).find(x=>re.test(x.h));if(s){s.deriv=steps.map(([m,w])=>({m,w}));}};
 put("x12p7",/./,[["i = I_0\\sin(\\omega t)","Take a sinusoidal current of peak value I0 and angular frequency omega; one full cycle takes T = 2 pi by omega."],["\\langle i^2\\rangle=\\frac{1}{T}\\int_0^T I_0^2\\sin^2(\\omega t)\\,dt","Heating depends on the square of the current, so average the square over one cycle rather than the current itself."],["\\frac{1}{T}\\int_0^T \\sin^2(\\omega t)\\,dt=\\frac{1}{2}","Over a full cycle sin squared spends as much time above one half as below, so its average is exactly one half."],["\\langle i^2\\rangle=\\frac{I_0^2}{2}","Substitute that average into the previous line."],["I_{\\text{rms}}=\\sqrt{\\langle i^2\\rangle}=\\frac{I_0}{\\sqrt{2}}=0.707\\,I_0","rms means the square root of the mean square; the identical factor applies to voltage, V rms = V0 by root two."]]);
 put("x12p9",/./,[["\\frac{n_2}{v_1}-\\frac{n_1}{u}=\\frac{n_2-n_1}{R_1}","Refraction at the first surface: the image it forms at v1 acts as the object for the second surface."],["\\frac{n_1}{v}-\\frac{n_2}{v_1}=\\frac{n_1-n_2}{R_2}","Refraction at the second surface, which forms the final image at v."],["\\frac{n_1}{v}-\\frac{n_1}{u}=(n_2-n_1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)","Add the two equations; v1 cancels because the intermediate image serves both surfaces."],["\\frac{1}{v}-\\frac{1}{u}=(n-1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)=\\frac{1}{f}","For a lens in air n1 = 1 and n2 = n, and the right side is defined as 1 by f."],["u\\to\\infty\\ \\Rightarrow\\ v=f","Parallel rays focus at the focal point, which is how the focal length is measured."]]);
 put("x12p10",/./,[["\\Delta=d\\sin\\theta","Two slits a distance d apart send rays to a point P; one ray travels further by d sin theta."],["\\sin\\theta\\approx\\tan\\theta=\\frac{y}{D}","When D is much larger than d and y, the angle is small and sine, tangent and the ratio agree."],["\\Delta=\\frac{d\\,y}{D}","Substituting the geometry into the path difference."],["\\frac{d\\,y_n}{D}=n\\lambda\\ \\Rightarrow\\ y_n=\\frac{n\\lambda D}{d}","A bright fringe needs a whole number of wavelengths of path difference."],["\\beta=y_{n+1}-y_n=\\frac{\\lambda D}{d}","The spacing is the same for every order, which is why the fringes are evenly spaced."]]);
 put("x12p12",/./,[["\\frac{mv^2}{r}=\\frac{ke^2}{r^2}","The Coulomb attraction supplies the centripetal force for a circular orbit."],["mvr=\\frac{nh}{2\\pi}","Bohr's condition: only orbits with angular momentum a whole number of h by 2 pi are allowed."],["r_n=\\frac{n^2h^2}{4\\pi^2mke^2}","Eliminate v between the two equations; the radius grows as n squared."],["E_n=K+U=\\frac{ke^2}{2r}-\\frac{ke^2}{r}=-\\frac{ke^2}{2r}","Kinetic energy is half the magnitude of the potential for a circular orbit, so the total is negative: the electron is bound."],["E_n=-\\frac{13.6}{n^2}\\ \\text{eV}","Insert the constants for hydrogen; the ground state sits at minus 13.6 eV."]]);
 put("x12p3",/./,[["q=nA v_d t\\,e","In a time t every free electron within a length v_d t crosses the section."],["I=\\frac{q}{t}=nAev_d","Current is charge crossing per unit time."],["v_d=\\frac{eE\\tau}{m}","The field accelerates an electron between collisions, with tau the mean free time."],["I=\\left(\\frac{ne^2\\tau}{m}\\right)AE","Substituting the drift velocity into the current relation."],["\\rho=\\frac{m}{ne^2\\tau}","Compare with I = (A by rho) E: resistivity is fixed by the same three microscopic quantities."]]);
 put("x12p1",/./,[["E_+=\\frac{kq}{(r-a)^2},\\qquad E_-=\\frac{kq}{(r+a)^2}","Fields at a point P on the axial line, from the near and far charges of the dipole."],["E=E_+-E_-=kq\\left[\\frac{1}{(r-a)^2}-\\frac{1}{(r+a)^2}\\right]","Both fields lie along the axis in opposite directions, so subtract them."],["E=kq\\,\\frac{4ra}{(r^2-a^2)^2}","Common denominator, then expand the difference of squares."],["E=\\frac{2kp}{r^3}","Put p = q times 2a and drop a squared against r squared for a short dipole."]]);
 put("x12p2",/./,[["E=\\frac{\\sigma}{\\varepsilon_0}","Each plate contributes sigma by 2 eps0, and the two add between the plates and cancel outside."],["V=Ed=\\frac{\\sigma d}{\\varepsilon_0}","Potential difference is field times separation for a uniform field."],["C=\\frac{Q}{V}=\\frac{\\varepsilon_0 A}{d}","Substitute sigma = Q by A and divide."],["C=\\frac{K\\varepsilon_0 A}{d}","A dielectric of constant K reduces the field by K, so the capacitance rises by K."]]);
 put("x12p5",/./,[["dB=\\frac{\\mu_0 I a^2}{2\\left(a^2+r^2\\right)^{3/2}}","Field on the axis of a single circular loop of radius a."],["B=\\int dB","A bar magnet is treated as a short solenoid, so integrate the loop field along its length."],["B_{\\text{axial}}=\\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3},\\qquad B_{\\text{eq}}=\\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}","For r much larger than the magnet, the integral collapses to the dipole field, half as strong on the equatorial line."]]);
 put("x12p8",/./,[["\\frac{\\partial^2 E}{\\partial x^2}=\\mu_0\\varepsilon_0\\frac{\\partial^2 E}{\\partial t^2}","Maxwell's equations in free space reduce to this relation between the space and time derivatives of the field."],["\\frac{\\partial^2 E}{\\partial x^2}=\\frac{1}{v^2}\\frac{\\partial^2 E}{\\partial t^2}","The standard wave equation, written for comparison."],["v=\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}=3\\times10^{8}\\ \\text{m/s}","Matching the coefficients gives the speed, and the measured constants give the speed of light."]]);
 put("x11p3",/./,[["a=\\frac{dv}{dt}\\ \\Rightarrow\\ dv=a\\,dt","Acceleration is constant, so the variables separate."],["v=u+at","Integrate from u to v over 0 to t."],["ds=(u+at)\\,dt","Substitute the velocity into ds = v dt."],["s=ut+\\tfrac{1}{2}at^2","Integrate again over the same interval."],["v^2=u^2+2as","Eliminate t between the first two results."]]);
 put("x11p4",/./,[["u_x=u\\cos\\theta,\\qquad u_y=u\\sin\\theta","Resolve the launch velocity once; after that the two directions are independent."],["T=\\frac{2u\\sin\\theta}{g}","The vertical velocity reverses at the same speed, so flight time is twice the rise time."],["R=u_xT=\\frac{u^2\\sin 2\\theta}{g}","Horizontal speed is constant, so the range is the horizontal component times the flight time."],["H=\\frac{u^2\\sin^2\\theta}{2g}","Height follows from the vertical velocity becoming zero at the top."]]);
 put("x11p8",/./,[["\\frac{GMm}{r^2}=\\frac{mv^2}{r}","Gravity supplies exactly the centripetal force needed for a circular orbit."],["v=\\sqrt{\\frac{GM}{r}}","Cancel the satellite mass and one factor of r."],["\\tfrac{1}{2}mv^2-\\frac{GMm}{R}=0\\ \\Rightarrow\\ v_e=\\sqrt{\\frac{2GM}{R}}","Escape needs the total energy to reach zero, so the kinetic energy must pay the whole potential well."]]);
 put("x11p10",/./,[["W_1=P_1A_1x_1,\\qquad W_2=P_2A_2x_2","Work done on the fluid at entry, and by the fluid at exit."],["\\Delta K=\\tfrac{1}{2}\\rho V\\left(v_2^2-v_1^2\\right)","Change in kinetic energy for the same volume V passing through."],["\\Delta U=\\rho Vg\\left(h_2-h_1\\right)","Change in potential energy of that volume."],["P_1+\\tfrac{1}{2}\\rho v_1^2+\\rho gh_1=P_2+\\tfrac{1}{2}\\rho v_2^2+\\rho gh_2","Energy conservation per unit volume, after dividing through by V."]]);
 put("x11p13",/./,[["\\Delta p=2mv_x","A molecule reverses its velocity component when it strikes the wall."],["F=\\frac{mv_x^2}{L}","Force is momentum change divided by the time between hits on that wall, 2L by vx."],["P=\\frac{mN}{3V}\\langle v^2\\rangle","Sum over all molecules, divide by the wall area, and use that the three directions share the motion equally."],["PV=\\frac{1}{3}mNv_{\\text{rms}}^2","Comparing with PV = NkT gives v rms = root of 3kT by m."]]);
})();


/* Class 11 maths, written from the NCERT chapter structure. */
Object.assign(NOTES,{
x11m1:{
 intro:"Sets is the language the rest of the book is written in: relations, functions, probability and inequalities all use it. The chapter is short on computation and long on precision, and boards ask the counting formulas and the Venn diagram questions.",
 objectives:["Write a set in roster and in set builder form","Find subsets, the power set and the number of subsets","Use union, intersection, difference and complement","Solve two-set and three-set counting problems"],
 formulas:["n(A union B) = n(A) + n(B) - n(A intersection B)","n(A union B union C) = sum of singles - sum of pairs + triple","A set with n elements has 2^n subsets","A - B = A intersection B'","(A union B)' = A' intersection B'","(A intersection B)' = A' union B'","n(A - B) = n(A) - n(A intersection B)"],
 sections:[
  {h:"Writing a set",p:["Roster form lists every element inside braces. Set builder form states the property, which is the only workable way for an infinite set.","The empty set has no elements and is a subset of every set. Two sets are equal when they have exactly the same elements, whatever order or repetition the list uses.","An interval is a set of real numbers written with brackets: closed brackets include the end point, open brackets do not."],
   list:["N natural numbers, Z integers, Q rationals, R reals","{x : x is an even natural number less than 10} is the same set as {2, 4, 6, 8}"]},
  {h:"Subsets and the power set",p:["A is a subset of B when every element of A is in B. If A also differs from B it is a proper subset.","Each element either appears in a subset or does not, so a set of n elements has 2 to the n subsets. The power set is the set of all of them, and it has 2 to the n elements."],
   f:["Number of subsets of a set with n elements = 2^n","Number of proper subsets = 2^n - 1"]},
  {h:"Operations and counting",p:["Union takes everything in either set, intersection takes only what is in both, and difference takes what is in the first but not the second. The complement is everything in the universal set that is outside the set.","De Morgan's laws turn a complement of a union into an intersection of complements. They are the fastest way to simplify a set expression before counting it.","For two sets the counting formula is the whole chapter in one line: add the two sizes, then subtract the overlap once because it was counted twice."],
   f:["n(A union B) = n(A) + n(B) - n(A intersection B)","Number with neither = total - n(A union B)"],
   ex:{q:"In a class of 40 students, 25 play cricket, 20 play football and 10 play both. How many play at least one game, and how many play neither?",steps:["At least one = 25 + 20 - 10 = 35","Neither = 40 - 35 = 5"],ans:"35 play at least one, 5 play neither."}},
  {h:"Common mistakes",p:["Mixing up union and intersection in a word problem is the usual mark-loser: read whether the question says both or either.","An element written twice in roster form still counts once, so {1, 1, 2} has two elements."]}
 ]},
x11m2:{
 intro:"Relations and Functions turns sets into links between sets, and then into the functions that the rest of mathematics is built on. The exam questions are about domain and range, and about recognising which relations are functions.",
 objectives:["Find the Cartesian product of two sets","Write a relation and its domain and range","Decide whether a relation is a function","Find the domain and range of standard functions"],
 formulas:["n(A x B) = n(A) x n(B)","A x B = {(a, b) : a in A, b in B}","A relation from A to B is a subset of A x B","Number of relations from an m-element set to an n-element set = 2^(mn)","Domain of 1/(a - x) is R minus {a}","Domain of root(a - x) is x less than or equal to a"],
 sections:[
  {h:"Cartesian product",p:["The Cartesian product pairs every element of the first set with every element of the second, in that order, so (1, 2) and (2, 1) are different pairs.","That is why the number of pairs is the product of the sizes, and why A x B is not the same set as B x A unless the sets are equal."]},
  {h:"Relations",p:["A relation from A to B is any subset of A x B: a rule, or just a list of pairs. The set of first elements used is the domain and the set of second elements used is the range.","The codomain is the whole target set, which may be larger than the range. A relation can also be written back to front, which gives the inverse relation."]},
  {h:"Functions",p:["A function is a relation in which every element of the domain has exactly one image. One input cannot give two outputs; two inputs giving the same output is allowed.","The vertical line test is the picture version: a vertical line must cut the graph once at most.","The standard functions to know by shape are the identity, the constant, the modulus, the greatest integer and the signum function."],
   f:["Modulus: |x| = x for x at least 0, and -x for x below 0","Greatest integer: the largest integer not greater than x","Signum: 1 for positive x, -1 for negative x, 0 at 0"],
   ex:{q:"Find the domain of f(x) = 1 / (x - 3).",steps:["The denominator must not be zero","x - 3 is not 0, so x is not 3"],ans:"All real numbers except 3."}},
  {h:"Domain and range traps",p:["For a square root the inside must be non-negative; for a fraction the denominator must not be zero. Those two rules settle most domain questions.","The range is not the codomain: work out the values actually produced, which for a modulus or a square is never negative."]}
 ]},
x11m3:{
 intro:"Trigonometric Functions extends the ratios of Class 10 to any angle, in radians, with signs set by the quadrant. Boards ask identities, general solutions and the graphs.",
 objectives:["Convert between degrees and radians and use arc length and sector area","Reduce allied angles to those of an acute angle","Prove and use the sum, difference and double angle identities","Write the general solution of a trigonometric equation"],
 formulas:["pi radians = 180 degrees, so 1 radian = 57 degrees 17 minutes","Arc length l = r theta, sector area = half r squared theta, theta in radians","sin squared x + cos squared x = 1","1 + tan squared x = sec squared x","1 + cot squared x = cosec squared x","sin(A + B) = sin A cos B + cos A sin B","cos 2A = 1 - 2 sin squared A = 2 cos squared A - 1","tan 2A = 2 tan A / (1 - tan squared A)","sin C + sin D = 2 sin((C+D)/2) cos((C-D)/2)"],
 sections:[
  {h:"Radian measure",p:["A radian is the angle at the centre of a circle subtended by an arc equal to the radius, so the whole circle is 2 pi radians. Calculus only works in radians.","Arc length and sector area come straight from the definition: the arc is r theta and the sector is half r squared theta, with theta in radians."],
   f:["l = r theta","Area of a sector = half r squared theta"]},
  {h:"Identities and allied angles",p:["The three Pythagorean identities all come from dividing sin squared plus cos squared equals one by cos squared or by sin squared.","Allied angles reduce anything to an acute angle: angles of the form n pi by 2 plus or minus x give back a ratio of x with a sign from the quadrant.","The compound angle formulas are the engine: the double angle, triple angle and sum to product forms are all derived from them, not memorised separately."],
   list:["All ratios positive in the first quadrant","Sine positive in the second, tangent in the third, cosine in the fourth"]},
  {h:"General solutions",p:["A trigonometric equation has infinitely many solutions because the functions repeat. The general solution writes them all with an integer n.","Sine repeats every 2 pi but is symmetric about pi by 2, which is where the plus or minus one to the n comes from. Cosine and tangent repeat more simply."],
   f:["sin x = k gives x = n pi + (-1)^n alpha","cos x = k gives x = 2 n pi plus or minus alpha","tan x = k gives x = n pi + alpha"],
   ex:{q:"Solve 2 sin x = 1.",steps:["sin x = 1/2, so the principal value is pi by 6","Sine is positive in the first and second quadrants"],ans:"x = n pi + (-1)^n pi by 6."}},
  {h:"Graphs worth knowing",p:["Sine and cosine run between minus one and one with a period of 2 pi; tangent runs through all values with a period of pi and breaks at odd multiples of pi by 2.","Sketching one period correctly answers most graph questions faster than any algebra."]}
 ]}
});

Object.assign(NOTES,{
x11m4:{
 intro:"Complex numbers extend the number line into a plane, so every complex number is also a point with a distance and a direction. The chapter is half algebra and half geometry, and the geometry is what the harder questions use.",
 objectives:["Work out powers of i and simplify expressions with i","Add, multiply and divide complex numbers using the conjugate","Find the modulus and argument and write the polar form","Use the properties of the cube roots of unity"],
 formulas:["i squared = -1, and powers of i repeat with period 4","For z = a + ib, modulus |z| = root of (a squared + b squared)","z times its conjugate = |z| squared","Polar form: z = r (cos theta + i sin theta), r the modulus and theta the argument","|z1 z2| = |z1| |z2| and arg(z1 z2) = arg z1 + arg z2","Cube roots of unity: 1, omega, omega squared, with 1 + omega + omega squared = 0","omega cubed = 1"],
 sections:[
  {h:"Algebra of complex numbers",p:["Add real parts to real parts and imaginary to imaginary. Multiplication is ordinary expansion with i squared replaced by minus one.","Division is done by multiplying above and below by the conjugate of the denominator, which makes the denominator real.","Powers of i cycle through i, minus one, minus i and one, so a large power is found by dividing the exponent by four and looking at the remainder."],
   f:["(a + ib)(c + id) = (ac - bd) + i(ad + bc)","Division: multiply by the conjugate of the denominator"]},
  {h:"Modulus, argument and polar form",p:["The modulus is the distance of the point from the origin and the argument is the angle it makes with the positive real axis, measured anticlockwise.","In polar form multiplication multiplies the moduli and adds the arguments, which is why powers and roots are easy in that form.","The principal argument lies between minus pi and pi; the quadrant decides whether the angle needs a correction of pi."],
   f:["z z bar = |z| squared","Argument of a product = sum of arguments"]},
  {h:"Cube roots of unity",p:["Solving z cubed equals one gives three roots: one itself, and a pair of complex conjugates written omega and omega squared.","They sit at the corners of an equilateral triangle on the unit circle, and their sum is zero. Both facts turn up in algebra questions far more often than the roots themselves."],
   f:["1 + omega + omega squared = 0","omega cubed = 1, so a high power of omega reduces to 1, omega or omega squared"],
   ex:{q:"Simplify (1 + i) / (1 - i).",steps:["Multiply above and below by 1 + i","(1 + i) squared = 1 + 2i - 1 = 2i, and (1 - i)(1 + i) = 1 + 1 = 2","So the quotient is 2i / 2 = i"],ans:"i"}}
 ]},
x11m5:{
 intro:"Linear inequalities are equations with a direction, and the only real difference is that multiplying by a negative number turns the sign around. Boards ask for the solution on a number line, and for the graphical region of a two-variable inequality.",
 objectives:["Solve a linear inequality in one variable and show the solution set","Graph a two-variable inequality as a half plane","Solve a system of inequalities and shade the feasible region","Handle strict and slack inequalities correctly"],
 formulas:["Adding or subtracting the same number keeps the inequality true","Multiplying or dividing by a negative number reverses the sign","Two-variable inequality: draw the boundary line, then test one point"],
 sections:[
  {h:"Rules that keep it true",p:["You may add or subtract anything on both sides, and multiply or divide by a positive number, without changing the direction.","Multiplying or dividing by a negative number reverses the direction. That single rule causes almost every mistake in the chapter.","Never multiply an inequality by an expression whose sign you do not know, such as x minus 2. Split into cases instead."],
   ex:{q:"Solve 3x - 5 < 7 and -2x is at least 6.",steps:["3x - 5 < 7 gives 3x < 12, so x < 4","-2x at least 6 gives x at most -3, because dividing by -2 reverses the sign"],ans:"x < 4, and x at most -3"}},
  {h:"Two variables and the graph",p:["Replace the inequality by an equation and draw the line. A strict inequality gives a dashed line, because the boundary itself is not included; a slack one gives a solid line.","Pick a test point not on the line, usually the origin, and shade the side where the inequality is true."]},
  {h:"Systems and the feasible region",p:["Two or more inequalities together give the region where all of them hold, which is the intersection of the half planes.","That intersection, with its corner points, is exactly the feasible region of a linear programming problem in Class 12, so the drawing has to be accurate rather than sketchy."]}
 ]},
x11m6:{
 intro:"Permutations and Combinations is counting with discipline: decide first whether order matters, then count. Most lost marks are not arithmetic but a wrong reading of the question.",
 objectives:["Use the fundamental principle of counting","Distinguish a permutation from a combination","Count arrangements with restrictions such as together or never together","Handle circular arrangements and repeated letters"],
 formulas:["nPr = n! / (n - r)!","nCr = n! / (r! (n - r)!)","nCr = nC(n - r)","nC0 = nCn = 1","nPr = nCr x r!","Circular arrangements of n objects = (n - 1)!","Number of subsets of n objects = 2^n, so non-empty subsets = 2^n - 1"],
 sections:[
  {h:"The counting principle",p:["If a job has stages, multiply the number of ways of each stage. If it has alternatives, add them.","That is the whole foundation: multiplication for and then, addition for either or."]},
  {h:"Permutations: order matters",p:["An arrangement of r objects chosen from n, order counting, is nPr. All n objects in a row is n factorial.","Arrangements round a circle are n minus one factorial, because rotating the whole arrangement gives the same one.","When letters repeat, divide by the factorial of each repeated count, since swapping identical letters changes nothing."],
   f:["nPr = n! / (n - r)!","Arrangements of a word = n! / (p! q! ...) for repeated letters"]},
  {h:"Combinations: order does not",p:["A selection of r objects from n, order ignored, is nCr. Choosing a team of five is a combination; arranging five people in a line is a permutation.","Because every selection of r can be arranged in r factorial ways, nPr equals nCr times r factorial. That is the bridge between the two."],
   f:["nCr = n! / (r! (n - r)!)","Choosing at least one from n objects = 2^n - 1"],
   ex:{q:"How many three-letter words can be made from five distinct letters, without repeating a letter?",steps:["Order matters, so it is a permutation","5P3 = 5! / 2! = 5 x 4 x 3"],ans:"60"}},
  {h:"Reading the question",p:["At least one means total minus none. Together means glue the objects into one block, arrange the block, then arrange inside it.","Never together is total arrangements minus the together ones, which is usually shorter than counting directly."]}
 ]},
x11m7:{
 intro:"The binomial theorem expands a sum raised to a power without multiplying it out. Boards ask the general term, the middle term, a term independent of x, and the sum of the coefficients.",
 objectives:["Write the expansion and the general term","Find a particular term, such as the term independent of x","Find the middle term and the greatest coefficient","Use the properties of the binomial coefficients"],
 formulas:["(a + b)^n = sum of nCr a^(n-r) b^r for r from 0 to n","General term T(r+1) = nCr a^(n-r) b^r","Number of terms = n + 1","Sum of all binomial coefficients = 2^n","nCr = nC(n-r)"],
 sections:[
  {h:"The general term",p:["The index r in the general term is one less than the term number, which is the usual off-by-one slip.","For a term independent of x, write the power of x in the general term and set it to zero, then solve for r. That single technique answers most of the questions in this chapter."],
   f:["T(r+1) = nCr a^(n-r) b^r"]},
  {h:"Middle term",p:["When n is even there is a single middle term, the term with r equal to n by 2. When n is odd there are two middle terms.","The greatest coefficient is not always the middle one when the two parts of the binomial have coefficients, so compare neighbouring terms by their ratio."]},
  {h:"Binomial coefficients",p:["The coefficients nC0, nC1 and so on are symmetric, since choosing r is the same as leaving out n minus r.","Putting x equal to one in the expansion gives their sum as 2 to the n. Putting x equal to minus one shows the alternating sum is zero, so the odd and even coefficients each add to 2 to the n minus one."],
   f:["nC0 + nC1 + ... + nCn = 2^n","nC0 + nC2 + ... = nC1 + nC3 + ... = 2^(n-1)"],
   ex:{q:"Find the term independent of x in (x + 1/x)^6.",steps:["General term is 6Cr x^(6-r) x^(-r) = 6Cr x^(6-2r)","For no x, 6 - 2r = 0, so r = 3","Coefficient is 6C3 = 20"],ans:"20"}}
 ]}
});

Object.assign(NOTES,{
x11m8:{
 intro:"Sequences and Series is the arithmetic of patterns: an arithmetic progression adds a fixed number, a geometric one multiplies by a fixed number. Boards ask for the nth term, a sum, or a proof that a sequence is one or the other.",
 objectives:["Find the nth term and the sum of an arithmetic progression","Find the nth term, the sum and the infinite sum of a geometric progression","Insert arithmetic and geometric means","Use the relation between the arithmetic and geometric means"],
 formulas:["AP: nth term = a + (n - 1) d","AP: sum of n terms = n/2 (2a + (n - 1)d) = n/2 (first + last)","GP: nth term = a r^(n-1)","GP: sum of n terms = a (r^n - 1) / (r - 1) for r not equal to 1","GP: sum to infinity = a / (1 - r) when the modulus of r is below 1","AM of a and b = (a + b) / 2, GM = root of ab","AM is at least GM, with equality only when the numbers are equal"],
 sections:[
  {h:"Arithmetic progression",p:["Each term is the previous one plus a constant difference, so the nth term is the first term plus n minus one times the difference.","Three numbers in AP are best written a minus d, a, a plus d, because their sum is then three a and the difference disappears from the first equation."],
   f:["a(n) = a + (n - 1) d","S(n) = n/2 (a + l) for a last term l"]},
  {h:"Geometric progression",p:["Each term is the previous one multiplied by a constant ratio. The nth term grows or shrinks geometrically, which is why the sum formula has r to the n in it.","The infinite sum converges only when the ratio is smaller than one in modulus, and then it is the first term over one minus the ratio. A question that asks for a repeating decimal as a fraction is this formula in disguise."],
   f:["a(n) = a r^(n-1)","S(infinity) = a / (1 - r) for |r| < 1"],
   ex:{q:"Find the sum of the first 10 terms of 3, 6, 12, ...",steps:["This is a GP with a = 3 and r = 2","S(10) = 3 (2^10 - 1) / (2 - 1) = 3 x 1023"],ans:"3069"}},
  {h:"Means and the inequality",p:["The arithmetic mean sits halfway between two numbers; the geometric mean sits at the point that makes them a GP.","For positive numbers the arithmetic mean is never smaller than the geometric mean, and the gap between them measures how far apart the numbers are. That inequality answers most of the minimum value questions in this chapter."],
   f:["AM = (a + b) / 2, GM = root of (ab)","AM at least GM"]}
 ]},
x11m9:{
 intro:"Straight Lines turns geometry into algebra: every line is a first degree equation, and every first degree equation is a line. The chapter is formulas plus sign care.",
 objectives:["Find the slope of a line and use the standard forms","Use parallel and perpendicular conditions","Find the angle between two lines and the distance from a point to a line","Write the equation of a line through a given point with a given condition"],
 formulas:["Slope m = (y2 - y1) / (x2 - x1), the tangent of the angle with the x axis","Point slope: y - y1 = m (x - x1)","Two point: (y - y1) / (x - x1) = (y2 - y1) / (x2 - x1)","Slope intercept: y = m x + c, intercept form x/a + y/b = 1","Parallel: m1 = m2. Perpendicular: m1 m2 = -1","Angle between lines: tan theta = modulus of (m2 - m1) / (1 + m1 m2)","Distance from a point to a line: modulus of (a x1 + b y1 + c) / root of (a squared + b squared)"],
 sections:[
  {h:"Slope and the forms of a line",p:["Slope is the rise over the run, and it is undefined for a vertical line, which is why vertical lines need their own form x equals a constant.","Every form is the same line written for a different piece of information. Choose the form that matches what the question gives you rather than converting afterwards.","Two intercepts give the intercept form directly, and the general form a x plus b y plus c equals zero covers every line including the vertical ones."],
   f:["y - y1 = m (x - x1)","x/a + y/b = 1"]},
  {h:"Parallel, perpendicular and angles",p:["Parallel lines share a slope. Perpendicular lines have slopes whose product is minus one, which fails for horizontal and vertical pairs, so treat those separately.","The angle between two lines comes from the tangent formula with a modulus, which gives the acute angle. Without the modulus you get a signed angle and the wrong answer in half the cases."],
   f:["m1 m2 = -1 for perpendicular lines","tan theta = |(m2 - m1) / (1 + m1 m2)|"]},
  {h:"Distance formulas",p:["The distance from a point to a line is measured along the perpendicular, and the formula is the line's left side evaluated at the point, divided by the normalising root.","For two parallel lines the same idea gives the distance as the difference of the constants over the same root, once both lines are written with the same coefficients.","The foot of the perpendicular and the image of a point in a line are found by intersecting the line with the perpendicular through the point."],
   f:["d = |a x1 + b y1 + c| / root of (a squared + b squared)","Between parallels: |c1 - c2| / root of (a squared + b squared)"],
   ex:{q:"Find the distance of the point (1, 2) from the line 3x + 4y - 5 = 0.",steps:["Substitute the point: 3(1) + 4(2) - 5 = 6","Divide by root of (9 + 16) = 5"],ans:"6/5 = 1.2 units"}}
 ]},
x11m10:{
 intro:"Conic Sections is the geometry of the circle, parabola, ellipse and hyperbola, all cut from a cone. Boards ask for the standard equation, the focus, the directrix, the eccentricity and the latus rectum.",
 objectives:["Write the standard equation of a circle and find its centre and radius","Use the standard forms of the parabola and identify focus and directrix","Find the eccentricity, foci and latus rectum of an ellipse and a hyperbola"],
 formulas:["Circle: (x - h) squared + (y - k) squared = r squared","Parabola: y squared = 4 a x, focus (a, 0), directrix x = -a, latus rectum 4a","Ellipse: x squared / a squared + y squared / b squared = 1 with a above b, c squared = a squared - b squared, e = c / a","Ellipse latus rectum = 2 b squared / a","Hyperbola: x squared / a squared - y squared / b squared = 1, c squared = a squared + b squared, e = c / a","Hyperbola asymptotes: y = plus or minus (b / a) x"],
 sections:[
  {h:"Circle",p:["A circle is the set of points at a fixed distance from a fixed centre, which is the distance formula squared.","The general form x squared plus y squared plus 2gx plus 2fy plus c equals zero is a circle with centre minus g, minus f and radius the root of g squared plus f squared minus c, provided that root is real."]},
  {h:"Parabola",p:["A parabola is the set of points equidistant from the focus and the directrix. The four standard forms differ only in which way it opens.","The latus rectum is the chord through the focus perpendicular to the axis, and its length is four times the focal distance, which is the quickest way to pin down a."],
   f:["y squared = 4 a x opens right, x squared = 4 a y opens up","Latus rectum = 4a"]},
  {h:"Ellipse and hyperbola",p:["In an ellipse the sum of the distances to the two foci is constant, and the eccentricity is below one. In a hyperbola the difference of the distances is constant and the eccentricity is above one.","For the ellipse the foci lie on the longer axis and c squared is a squared minus b squared; for the hyperbola c squared is a squared plus b squared. Mixing those two up is the standard error.","The hyperbola has asymptotes the branches approach, and its latus rectum follows the same formula as the ellipse's."],
   f:["Ellipse: c squared = a squared - b squared, e = c / a below 1","Hyperbola: c squared = a squared + b squared, e = c / a above 1"],
   ex:{q:"Find the eccentricity of the ellipse x squared / 25 + y squared / 9 = 1.",steps:["a squared = 25, b squared = 9","c squared = 25 - 9 = 16, so c = 4","e = c / a = 4 / 5"],ans:"e = 0.8"}}
 ]},
x11m11:{
 intro:"Three Dimensional Geometry adds a third axis, so every point needs three numbers and every formula grows one term. The chapter is short and mostly about applying two formulas correctly.",
 objectives:["Locate a point in space and name its octant","Find the distance between two points in space","Use the section and midpoint formulas","Understand direction ratios and direction cosines"],
 formulas:["Distance between two points = root of the sum of the squares of the coordinate differences","Midpoint = average of each pair of coordinates","Section formula: (m x2 + n x1) / (m + n) for each coordinate, for the point dividing in the ratio m to n","Direction cosines satisfy l squared + m squared + n squared = 1","Centroid = average of the three vertices"],
 sections:[
  {h:"Coordinates in space",p:["Three mutually perpendicular planes through the origin divide space into eight octants, and the signs of the three coordinates decide which one a point is in.","A point on the x axis has both other coordinates zero; a point on a coordinate plane has one coordinate zero. Reading that from the coordinates is a common one-mark question."]},
  {h:"Distance and section formulas",p:["The distance formula is Pythagoras applied twice: once inside a coordinate plane, then once more with the third coordinate.","The section formula weights each coordinate by the opposite part of the ratio, which is why the point dividing in the ratio m to n uses m times the second point plus n times the first.","The midpoint is the section formula with equal parts, and the centroid is the average of the three vertices."],
   f:["d = root of ((x2 - x1) squared + (y2 - y1) squared + (z2 - z1) squared)","Midpoint = ((x1 + x2)/2, (y1 + y2)/2, (z1 + z2)/2)"],
   ex:{q:"Find the distance between (1, 2, 3) and (4, 6, 3).",steps:["Differences are 3, 4 and 0","Root of (9 + 16 + 0) = root of 25"],ans:"5 units"}}
 ]}
});

Object.assign(NOTES,{
x11m12:{
 intro:"Limits and Derivatives is the doorway to calculus: a limit says where a function is heading, and a derivative is the limit of a rate of change. Boards ask standard limits, derivatives from first principles and the product and quotient rules.",
 objectives:["Evaluate a limit by substitution, factorising or rationalising","Use the standard limits involving sine, e and log","Find a derivative from first principles","Apply the product, quotient and chain rules"],
 formulas:["Limit of sin x / x = 1 as x tends to 0, x in radians","Limit of (1 - cos x) / x squared = 1/2 as x tends to 0","Limit of (e to the x - 1) / x = 1 and of log(1 + x) / x = 1 as x tends to 0","Derivative of x to the n = n x to the n - 1","Product rule: (uv) dash = u dash v + u v dash","Quotient rule: (u/v) dash = (u dash v - u v dash) / v squared","Chain rule: differentiate the outside, then multiply by the derivative of the inside"],
 sections:[
  {h:"The idea of a limit",p:["A limit is the value a function approaches, not the value it takes. A function can have a limit at a point where it is not even defined.","The limit exists only when the left hand and right hand limits agree, which is why a jump or a break in the graph means no limit.","Substitute first; if you get zero over zero, factorise, rationalise or use a standard limit instead of concluding anything."],
   f:["lim (x to a) of a polynomial = its value at a","A limit exists when the two one-sided limits are equal"]},
  {h:"Standard limits",p:["The sine limit is the one that makes the calculus of trigonometric functions work, and it holds only in radians.","The exponential and logarithm limits come in pairs and are the base of every derivative of e to the x and log x."],
   f:["sin x / x tends to 1","(e^x - 1) / x tends to 1"]},
  {h:"The derivative",p:["The derivative is the limit of the change in y over the change in x as the change goes to zero, which is the slope of the tangent.","From first principles means exactly that limit, written out: expand f of x plus h, subtract f of x, divide by h, then let h go to zero.","Once the rules are known, first principles is only needed when a question names it."],
   f:["f dash (x) = limit as h tends to 0 of (f(x + h) - f(x)) / h","d/dx of x to the n = n x to the n - 1"],
   ex:{q:"Differentiate x squared from first principles.",steps:["(x + h) squared - x squared = 2xh + h squared","Divide by h: 2x + h","Let h tend to 0"],ans:"2x"}}
 ]},
x11m13:{
 intro:"Statistics in Class 11 is about spread, not averages: mean deviation, variance and standard deviation, and how to compare two sets fairly. The formulas are mechanical, and the arithmetic is where marks are lost.",
 objectives:["Find the mean deviation about the mean and about the median","Compute variance and standard deviation for raw and grouped data","Compare two distributions using the coefficient of variation"],
 formulas:["Mean deviation about the mean = sum of modulus of (x - mean) / n","Variance = sum of (x - mean) squared / n, or the shortcut sum x squared / n minus (mean) squared","Standard deviation = root of the variance","For grouped data, x is the class mark and the frequencies weight each term","Coefficient of variation = standard deviation / mean x 100"],
 sections:[
  {h:"Measures of dispersion",p:["Range is the coarsest measure and uses only two values, so a single outlier destroys it. Mean deviation uses every value but takes the modulus, which makes it hard to handle algebraically.","Variance is the average of the squared deviations, which is why it is the one that calculus and further statistics can use.","The shortcut formula, mean of the squares minus the square of the mean, is faster and avoids rounding the mean first."],
   f:["Mean deviation = (1/n) sum |x - mean|","Variance = (1/n) sum (x - mean) squared"]},
  {h:"Grouped data",p:["For a grouped table the class mark stands in for every observation in that class, and the frequencies weight each term.","Using a step deviation with an assumed mean keeps the numbers small; the answer is the same, so it is worth doing whenever the marks are large."]},
  {h:"Comparing two sets",p:["A larger standard deviation means more spread, but only if the means are comparable.","The coefficient of variation removes the units and the scale, so it is the right measure when the two sets have very different means. The more consistent set is the one with the smaller coefficient."],
   f:["CV = (standard deviation / mean) x 100 percent"],
   ex:{q:"A batsman has mean 40 and standard deviation 8. Find the coefficient of variation.",steps:["CV = 8 / 40 x 100"],ans:"20 per cent"}}
 ]},
x11m14:{
 intro:"Probability in Class 11 is built on sets: the sample space is a set, an event is a subset, and probability is a way of measuring subsets. Boards ask the axiomatic approach, the addition rule and equally likely outcomes.",
 objectives:["Write the sample space of a random experiment","Use the axiomatic definition of probability","Apply the addition rule for two events","Distinguish mutually exclusive from exhaustive events"],
 formulas:["P(E) = number of favourable outcomes / total number of outcomes, when outcomes are equally likely","0 at most P(E) at most 1, and P(sample space) = 1","P(not E) = 1 - P(E)","P(A or B) = P(A) + P(B) - P(A and B)","If A and B are mutually exclusive, P(A or B) = P(A) + P(B)"],
 sections:[
  {h:"Sample space and events",p:["The sample space lists every possible outcome. An event is any subset of it, so the algebra of events is the algebra of sets: union, intersection and complement.","Two events are mutually exclusive when they cannot happen together, so their intersection is empty. They are exhaustive when between them they cover the whole sample space.","Equally likely outcomes let probability be counted, which is why most school questions reduce to counting."],
   f:["P(A union B) = P(A) + P(B) - P(A intersection B)","P(A') = 1 - P(A)"]},
  {h:"The axiomatic approach",p:["Probability is a function on events that gives every event a number between zero and one, gives the sample space one, and adds over mutually exclusive events.","Everything else, including the addition rule and the complement rule, follows from those three requirements rather than being assumed."]},
  {h:"Counting carefully",p:["The commonest error is counting outcomes that are not equally likely as if they were, for example treating the sums of two dice as equally likely.","Write the sample space as ordered pairs when the experiment has two stages, then count. That single habit removes most mistakes in this chapter."],
   ex:{q:"Two dice are thrown. Find the probability that the sum is 8.",steps:["The sample space has 36 ordered pairs","Sums of 8: (2,6), (3,5), (4,4), (5,3), (6,2), so 5 outcomes"],ans:"5/36"}}
 ]}
});

Object.assign(NOTES,{
x12p15:{
 intro:"Communication Systems sits in the AHSEC list but has been dropped from the current NCERT book, so there is no lecture for it and the questions come from the AHSEC list itself. The chapter is descriptive: what a communication system is made of, what bandwidth means, how radio waves travel, and why modulation is needed.",
 objectives:["Name the elements of a communication system and what each does","Use the terms bandwidth, baseband and carrier correctly","Explain ground wave, sky wave and space wave propagation","State why modulation is needed and what AM and FM do to a signal"],
 formulas:["Bandwidth of a signal = highest frequency minus lowest frequency","Bandwidth of an amplitude modulated wave = twice the frequency of the modulating signal","Space wave range = root of (2 R h), for antenna height h and earth radius R","Voice bandwidth is about 300 Hz to 3100 Hz, taken as 3 kHz"],
 sections:[
  {h:"Elements of a communication system",p:["Every system has three parts: a transmitter that converts the message into a signal, a channel that carries it, and a receiver that recovers the message. Noise enters along the channel and sets the limit on how far a signal can travel.","The message is the information, the signal is its electrical form, and the carrier is a high frequency wave that the message is put onto so that it can be radiated."]},
  {h:"Bandwidth and signals",p:["A signal occupies a band of frequencies, and its bandwidth is the width of that band. Speech needs about 3 kHz, music needs about 20 kHz, and video needs several MHz.","Transmission only works when the channel can carry the whole band, which is why television needs far more bandwidth than a telephone call.","A baseband signal is transmitted as it is; a passband signal is shifted up to a carrier frequency."]},
  {h:"Propagation of radio waves",p:["Ground waves travel along the surface and are useful up to a few tens of kilometres, mainly at low and medium frequencies.","Sky waves are reflected by the ionosphere, which lets short waves reach beyond the horizon and makes long distance communication possible without cables.","Space waves travel in a straight line and are limited by the horizon, so the range grows with the square root of the antenna height. This is why television and microwave links use tall towers or satellites."],
   f:["Space wave range = root of (2 R h)"]},
  {h:"Modulation",p:["Antennas must be comparable in size to the wavelength to radiate efficiently, so a few kilohertz signal would need an impractically long antenna. Modulation puts the message onto a high frequency carrier, which shrinks the antenna and lets several signals share the band by using different carriers.","In amplitude modulation the amplitude of the carrier follows the message; in frequency modulation the frequency does. FM is more resistant to noise because noise mostly changes amplitude, and that is why music radio uses it."],
   f:["AM bandwidth = 2 x modulating frequency"]}
 ]}
});
