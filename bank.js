/* Question bank. MCQ rows: [question, optionA, optionB, optionC, optionD, correctIndex, why]
   Numerical generators: deterministic per attempt, answer computed in code, never typed. */

const MCQ = {
x12c1:[
 ["Which quantity is unchanged when a solution is diluted with water?","Molarity","Molality","Moles of solute","Mass percent",2,"Water is added, the solute stays. Moles of solute are fixed; every concentration term falls."],
 ["Molality is defined per","litre of solution","kilogram of solvent","kilogram of solution","mole of solute",1,"Molality = moles of solute / mass of solvent in kg. Molarity uses litres of solution."],
 ["Two liquids form an ideal solution. The vapour pressure of the solution is","equal to the higher pure vapour pressure","the mole-fraction weighted sum of pure vapour pressures","always lower than both pure values","independent of composition",1,"Raoult's law: p = xA pA0 + xB pB0."],
 ["Osmotic pressure of a solution is given by","pi = nRT","pi = CRT","pi = Kb m","pi = Kh x",1,"pi = CRT, C in mol per litre, R = 0.0821 L atm per K per mol, or 8.314 J per K per mol for kPa."],
 ["Which aqueous solution has the highest boiling point at the same molality?","Glucose","NaCl","CaCl2","Urea",2,"CaCl2 gives i = 3 (complete dissociation), so the effective molality is largest."],
 ["Henry's law constant Kh increases with","decreasing temperature","increasing temperature","increasing pressure","decreasing pressure",1,"Solubility of a gas falls as temperature rises, so Kh rises with temperature."],
 ["A solution showing positive deviation from Raoult's law has","A-B interactions stronger than A-A and B-B","A-B interactions weaker than A-A and B-B","no interaction between A and B","an exactly ideal mixture",1,"Weaker A-B forces let molecules escape more easily, so vapour pressure is higher than predicted."]
],
x12c2:[
 ["The SI unit of molar conductivity is","S m2 mol-1","S cm-1","ohm cm2","S mol-1",0,"Molar conductivity = conductivity / concentration, giving S m2 mol-1."],
 ["On dilution, molar conductivity of a weak electrolyte","decreases","increases","stays constant","first falls then rises",1,"More ions form and ion-ion interference drops, so molar conductivity rises."],
 ["For the cell Zn | Zn2+ || Cu2+ | Cu, E cell is","negative and the reaction is spontaneous","positive and the reaction is spontaneous","zero at all concentrations","independent of concentration",1,"E cell = E cathode - E anode = 0.34 - (-0.76) = +1.10 V."],
 ["One faraday deposits how many grams of copper from CuSO4?","63.5","31.75","127","12.7",1,"Cu2+ needs 2 F per mole, so 1 F gives 63.5/2 = 31.75 g."]
],
x12c3:[
 ["For a first-order reaction the half-life is","proportional to initial concentration","inversely proportional to initial concentration","independent of initial concentration","proportional to the square of concentration",2,"t half = 0.693/k, no concentration term."],
 ["The unit of the rate constant of a zero-order reaction is","s-1","mol L-1 s-1","L mol-1 s-1","mol-1 L s-1",1,"Rate = k, so k carries the units of rate."],
 ["A catalyst speeds a reaction by","increasing the energy of the reactants","lowering the activation energy","increasing the enthalpy change","shifting the equilibrium constant",1,"It provides an alternative path with lower Ea; the equilibrium constant is unchanged."]
],
x12c4:[
 ["Which ion has the highest number of unpaired electrons?","Mn2+","Fe2+","Cu2+","Zn2+",0,"Mn2+ is d5, five unpaired. Fe2+ d6 (4), Cu2+ d9 (1), Zn2+ d10 (0)."],
 ["The most common oxidation state of lanthanoids is","+2","+3","+4","+6",1,"+3 dominates; +2 and +4 appear but are less common."],
 ["KMnO4 acts as an oxidising agent in acidic medium and is reduced to","MnO2","Mn2+","MnO4 2-","Mn",1,"In acid, Mn(VII) goes to Mn(II), a five-electron change."]
],
x12c5:[
 ["The coordination number of Fe in [Fe(CN)6]3- is","3","4","6","2",2,"Six cyanide ligands surround the metal."],
 ["Which complex is diamagnetic?","[Ni(CN)4]2-","[NiCl4]2-","[CoF6]3-","[Fe(H2O)6]2+",0,"dsp2 square planar, all electrons paired."],
 ["IUPAC name of [Co(NH3)5Cl]Cl2 is","pentaamminechloridocobalt(III) chloride","chloridopentaamminecobalt(II) chloride","pentaamminechlorocobalt(III) dichloride","cobalt pentaammine chloride",0,"Ligands alphabetical, oxidation state +3, two chloride ions outside."]
],
x12c6:[
 ["Which undergoes SN1 fastest?","CH3Cl","C2H5Cl","(CH3)3CCl","CH2=CHCl",2,"Tertiary carbocation is the most stable."],
 ["Haloarenes are less reactive than haloalkanes towards nucleophilic substitution because of","steric hindrance","partial double-bond character of the C-X bond","low polarity","high boiling point",1,"Resonance with the ring shortens and strengthens the C-X bond."],
 ["The reagent for the Finkelstein reaction is","NaI in dry acetone","AgNO2","KOH in water","Zn/HCl",0,"NaI in dry acetone swaps Br or Cl for I."]
],
x12c7:[
 ["Phenol is more acidic than ethanol because","the phenoxide ion is resonance stabilised","phenol is aromatic","ethanol is a weaker base","of hydrogen bonding",0,"The negative charge delocalises into the ring."],
 ["Which reagent converts an alcohol to an alkyl chloride with retention-free SN2?","PCl5","SOCl2 with pyridine","H2SO4","NaCl",1,"SOCl2 gives clean inversion with SO2 and HCl as gases."],
 ["Williamson synthesis gives best yields with","tertiary alkyl halides","primary alkyl halides","aryl halides","vinyl halides",1,"Primary halides avoid elimination."]
],
x12c8:[
 ["Tollens' reagent gives a silver mirror with","benzophenone","acetaldehyde","benzyl alcohol","acetic acid",1,"Aldehydes only; ketones do not respond."],
 ["The Cannizzaro reaction needs","an aldehyde with no alpha hydrogen","a ketone with alpha hydrogen","a primary alcohol","a carboxylic acid",0,"Disproportionation of alpha-H-free aldehydes in strong alkali."],
 ["Acetone and HCN give","a cyanohydrin","an oxime","a hydrazone","an acetal",0,"Nucleophilic addition of cyanide to the carbonyl."]
],
x12c9:[
 ["Amines are basic because","the nitrogen lone pair accepts a proton","they are aromatic","they contain N-H bonds","they are polar",0,"The lone pair on nitrogen is available."],
 ["The order of basicity in aqueous solution is","NH3 > CH3NH2 > (CH3)2NH","(CH3)2NH > CH3NH2 > NH3","(CH3)3N > (CH3)2NH > CH3NH2","CH3NH2 > (CH3)2NH > NH3",1,"Solvation and inductive effects together peak at the secondary amine."],
 ["Carbylamine test is given by","primary amines","secondary amines","tertiary amines","amides",0,"Only primary amines form isocyanides with CHCl3 and KOH."]
],
x12c10:[
 ["Sucrose on hydrolysis gives","glucose and fructose","glucose and galactose","fructose and mannose","maltose and glucose",0,"Invert sugar."],
 ["The linkage joining two amino acids in a protein is","glycosidic","peptide","ester","phosphodiester",1,"Amide bond between COOH and NH2."],
 ["Vitamin C is","fat soluble","water soluble","a protein","a steroid",1,"Ascorbic acid is water soluble."]
],
x12p1:[
 ["The electric field inside a charged conductor in electrostatic equilibrium is","maximum at the centre","zero","equal to the surface field","directed radially inward",1,"Charges sit on the surface and cancel the interior field."],
 ["Flux through a closed surface depends on","the shape of the surface","the charge enclosed","the position of charges outside","the surface area",1,"Gauss's law: flux = q enclosed / epsilon0."],
 ["Two point charges +q and -q are separated by 2a. The field at the midpoint is","zero","kq/a2 directed towards -q","2kq/a2 directed towards -q","kq/4a2",2,"Both fields point the same way, so they add: 2kq/a2."]
],
x12p2:[
 ["Capacitance of a parallel plate capacitor is doubled by","doubling the separation","halving the separation","doubling the plate area and the separation","halving the plate area",1,"C = epsilon0 A / d, so halving d doubles C."],
 ["The energy stored in a capacitor is","CV","CV2","1/2 CV2","1/2 C2V",2,"U = 1/2 CV^2 = 1/2 QV = Q^2/2C."],
 ["Equipotential surfaces are","parallel to the field lines","perpendicular to the field lines","always planes","always spheres",1,"No work is done moving along them, so E is normal to the surface."]
],
x12p3:[
 ["The drift velocity of electrons in a metal is of the order of","10^6 m/s","10^-4 m/s","10 m/s","10^-10 m/s",1,"About 10^-4 m/s, while the field travels near light speed."],
 ["Resistivity of a conductor with temperature","increases","decreases","stays constant","falls to zero",0,"More collisions with lattice vibrations."],
 ["Three 6 ohm resistors in parallel give","18 ohm","6 ohm","2 ohm","3 ohm",2,"1/R = 3/6, so R = 2 ohm."]
],
x12p4:[
 ["A charged particle moving parallel to a magnetic field feels","maximum force","zero force","a force into the page","a force along the field",1,"F = qvB sin(theta); theta = 0 gives zero."],
 ["The radius of a charged particle's circular path in a magnetic field is","mv/qB","qB/mv","mvB/q","q/mvB",0,"r = mv/qB."],
 ["The magnetic field at the centre of a circular coil of N turns is","mu0 I / 2R","mu0 N I / 2R","mu0 N I R","2 mu0 N I / R",1,"Each turn contributes, so multiply by N."]
],
x12p6:[
 ["Lenz's law is a consequence of","conservation of charge","conservation of energy","conservation of momentum","Coulomb's law",1,"The induced current opposes the change that made it."],
 ["Self-inductance of a coil depends on","current through it","rate of change of current","geometry and core material","the emf induced",2,"L is geometric; the emf depends on current change."],
 ["The unit of magnetic flux is","tesla","weber","henry","ohm",1,"1 Wb = 1 T m2."]
],
x12p9:[
 ["The focal length of a plane mirror is","zero","infinite","equal to the object distance","negative",1,"R is infinite, so f = R/2 is infinite."],
 ["Total internal reflection needs light to travel from","rarer to denser medium","denser to rarer medium","any medium at any angle","vacuum to glass",1,"And the angle must exceed the critical angle."],
 ["A convex lens of focal length f forms a real image at 2f when the object is at","f","2f","infinity","f/2",1,"1/v - 1/u with u = 2f gives v = 2f."]
],
x12p10:[
 ["In Young's double slit experiment, fringe width is","inversely proportional to slit separation","proportional to slit separation","independent of wavelength","independent of the distance to the screen",0,"beta = lambda D / d."],
 ["The phenomenon proving the transverse nature of light is","interference","diffraction","polarisation","reflection",2,"Only transverse waves can be polarised."],
 ["Path difference for the first dark fringe in YDSE is","lambda","lambda/2","2 lambda","lambda/4",1,"Destructive interference at odd multiples of lambda/2."]
],
x12p11:[
 ["The photoelectric effect shows that light","is a continuous wave","comes in quanta","has no momentum","travels slower in vacuum",1,"Energy is delivered in packets of h nu."],
 ["Stopping potential depends on","intensity","frequency","distance from source","angle of incidence",1,"eV0 = h nu - phi."],
 ["de Broglie wavelength of a particle is","h/p","hp","p/h","h/E",0,"lambda = h/mv."]
],
x12p13:[
 ["The binding energy per nucleon peaks near mass number","4","56","120","238",1,"Around iron-56, about 8.8 MeV."],
 ["In beta-minus decay the atomic number","decreases by 1","increases by 1","stays the same","decreases by 2",1,"A neutron turns into a proton."],
 ["Half-life of a sample is 10 days. Fraction left after 30 days is","1/2","1/4","1/8","1/16",2,"Three half-lives: (1/2)^3."]
],
x12p14:[
 ["In a p-n junction under forward bias the depletion layer","widens","narrows","stays the same","breaks down",1,"The applied field opposes the barrier field."],
 ["A Zener diode is used as","an amplifier","a voltage regulator","a rectifier only","an oscillator",1,"It works in reverse breakdown at a stable voltage."],
 ["In a common-emitter amplifier the output is","in phase with input","180 degrees out of phase","90 degrees out of phase","independent of input",1,"Base-emitter input, collector output, inverted."]
],
x12m1:[
 ["If f: R to R, f(x) = x^2, then f is","one-one and onto","one-one but not onto","neither one-one nor onto","onto but not one-one",2,"Both 2 and -2 map to 4, and negatives are never hit."],
 ["The number of equivalence relations on the set {1,2,3} is","3","5","7","9",1,"Bell number B3 = 5."],
 ["If f(x) = 3x - 2, then f inverse of x is","(x+2)/3","(x-2)/3","3x+2","1/(3x-2)",0,"Solve y = 3x - 2 for x."]
],
x12m3:[
 ["If A is a 3x3 matrix and |A| = 5, then |2A| is","10","15","40","125",2,"|kA| = k^n |A| = 8 x 5."],
 ["A square matrix A is skew-symmetric if","A = A transpose","A = -A transpose","A is diagonal","A is singular",1,"Diagonal entries must be zero."],
 ["(AB) transpose equals","A transpose B transpose","B transpose A transpose","AB","BA",1,"The order reverses."]
],
x12m4:[
 ["If two rows of a determinant are identical, its value is","1","0","-1","undefined",1,"The determinant vanishes."],
 ["Area of a triangle with vertices (0,0), (3,0), (0,4) is","6","12","7","24",0,"Half the base times height = 6."],
 ["If A is invertible then |A inverse| equals","|A|","1/|A|","-|A|","|A|^2",1,"|A A inverse| = |I| = 1."]
],
x12m7:[
 ["Integral of 1/x dx is","ln|x| + C","x^2/2 + C","-1/x^2 + C","e^x + C",0,"Standard result, valid for x not zero."],
 ["Integral from 0 to pi/2 of sin x dx is","0","1","2","pi/2",1,"[-cos x] from 0 to pi/2 = 1."],
 ["Integral of e^x (f(x) + f'(x)) dx is","e^x f(x) + C","e^x + C","f(x) + C","e^x f'(x) + C",0,"The classic product rule reversal."]
],
x12m13:[
 ["If A and B are independent, P(A and B) equals","P(A) + P(B)","P(A) P(B)","P(A|B)","P(A) + P(B) - P(A and B)",1,"Definition of independence."],
 ["A die is thrown twice. P(sum is 9) is","1/9","1/6","5/36","1/12",0,"Favourable pairs: (3,6),(4,5),(5,4),(6,3) = 4/36 = 1/9."],
 ["Bayes' theorem relates","prior and posterior probabilities","means and variances","permutations and combinations","independent events only",0,"It updates a prior with the likelihood."]
],
x11c1:[
 ["The number of significant figures in 0.00250 is","2","3","4","5",1,"Leading zeros do not count; the trailing zero does."],
 ["Molar mass of H2SO4 is","98 g/mol","96 g/mol","100 g/mol","80 g/mol",0,"2(1) + 32 + 4(16)."],
 ["One mole of any gas at STP occupies","11.2 L","22.4 L","24.0 L","1 L",1,"22.4 L at 273 K and 1 bar (22.7 L at 1 atm in newer data)."]
],
x11p2:[
 ["Which is a dimensionless quantity?","Strain","Stress","Force","Pressure",0,"Strain is a ratio of two lengths."],
 ["The dimensional formula of pressure is","MLT-2","ML-1T-2","ML2T-2","M L-3",1,"Force per area."],
 ["The number of base SI units is","5","6","7","9",2,"Seven: kg, m, s, A, K, mol, cd."]
],
x11p5:[
 ["A body in equilibrium must have","zero net force only","zero net torque only","both net force and net torque zero","constant velocity only",2,"Both conditions are needed for a rigid body."],
 ["The impulse equals","change in momentum","rate of change of momentum","force times distance","mass times distance",0,"J = F t = change in p."],
 ["Friction that acts when a body is at rest is","kinetic","static","rolling","sliding",1,"Static friction, up to a maximum value."]
],
x11m1:[
 ["If A has 3 elements, the number of subsets of A is","3","6","8","9",2,"2^3 = 8."],
 ["A - B equals","A intersect B","A intersect B complement","A union B","B - A",1,"Elements of A not in B."],
 ["The empty set is a subset of","no set","itself only","every set","only sets with no elements",2,"Vacuous truth."]
],
x11m8:[
 ["The sum of the first n natural numbers is","n(n+1)","n(n+1)/2","n^2","2n",1,"Standard result."],
 ["In an AP, the nth term is","a + nd","a + (n-1)d","a - (n-1)d","n(a+d)",1,"First term plus n-1 steps."],
 ["The sum of an infinite GP with |r| < 1 is","a/(1-r)","a(1-r)","a r","a/(1+r)",0,"Standard result."]
]
};

/* ---------- numerical generators ---------- */
function rnd(a,b,step){ const n=Math.floor((b-a)/step)+1; return +(a+Math.floor(Math.random()*n)*step).toFixed(3); }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function fmt(x,d){ const s=(+x).toFixed(d===undefined?3:d); return s.indexOf(".")>=0?s.replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,""):s; }

const NUM = [
 {chap:"x12c1", title:"Molarity from mass",
  make(){ const m=rnd(2,20,1), V=rnd(100,1000,50), M=pick([40,58.5,98,60,180]);
    const mol=m/M, ans=mol/(V/1000);
    return {q:`${m} g of a solute of molar mass ${M} g/mol is dissolved to make ${V} mL of solution. Find the molarity.`,
      ans:ans, unit:"mol/L", dp:3, steps:[`moles = ${m} / ${M} = ${fmt(mol,4)} mol`,`volume = ${V} mL = ${fmt(V/1000,3)} L`,`M = ${fmt(mol,4)} / ${fmt(V/1000,3)} = ${fmt(ans,3)} M`]}; } },
 {chap:"x12c1", title:"Molality from mass of solvent",
  make(){ const m=rnd(2,15,1), w=rnd(100,800,25), M=pick([40,60,98,180]);
    const mol=m/M, ans=mol/(w/1000);
    return {q:`${m} g of solute (molar mass ${M} g/mol) is dissolved in ${w} g of solvent. Find the molality.`,
      ans:ans, unit:"mol/kg", dp:3, steps:[`moles = ${m}/${M} = ${fmt(mol,4)} mol`,`solvent = ${w} g = ${fmt(w/1000,3)} kg`,`m = ${fmt(mol,4)} / ${fmt(w/1000,3)} = ${fmt(ans,3)} m`]}; } },
 {chap:"x12c1", title:"Boiling point elevation",
  make(){ const m=rnd(0.1,2,0.1), Kb=0.512, i=pick([1,1,2,3]);
    const dT=i*Kb*m, ans=100+dT;
    return {q:`An aqueous solution is ${fmt(m,2)} molal. Kb for water is 0.512 K kg/mol and the solute gives i = ${i}. Find the boiling point.`,
      ans:ans, unit:"°C", dp:3, steps:[`dTb = i Kb m = ${i} x 0.512 x ${fmt(m,2)} = ${fmt(dT,4)} K`,`boiling point = 100 + ${fmt(dT,4)} = ${fmt(ans,3)} °C`]}; } },
 {chap:"x12c1", title:"Osmotic pressure",
  make(){ const C=rnd(0.01,0.5,0.01), T=pick([298,300,310]), i=pick([1,2,3]);
    const ans=i*C*0.0821*T;
    return {q:`Find the osmotic pressure of a ${fmt(C,2)} M solution at ${T} K, taking i = ${i}. R = 0.0821 L atm / (K mol).`,
      ans:ans, unit:"atm", dp:3, steps:[`pi = i C R T`,`= ${i} x ${fmt(C,2)} x 0.0821 x ${T}`,`= ${fmt(ans,3)} atm`]}; } },
 {chap:"x12c2", title:"Cell emf and Gibbs energy",
  make(){ const n=pick([1,2]), E=rnd(0.3,1.5,0.05), ans=-n*96485*E/1000;
    return {q:`A cell has E cell = ${fmt(E,2)} V and n = ${n}. Find delta G in kJ/mol. F = 96485 C/mol.`,
      ans:ans, unit:"kJ/mol", dp:1, steps:[`delta G = -n F E`,`= -${n} x 96485 x ${fmt(E,2)}`,`= ${fmt(ans,1)} kJ/mol`]}; } },
 {chap:"x12c3", title:"First-order half life",
  make(){ const k=rnd(0.001,0.05,0.001), ans=0.693/k;
    return {q:`For a first-order reaction k = ${fmt(k,3)} s-1. Find the half-life in seconds.`,
      ans:ans, unit:"s", dp:1, steps:[`t half = 0.693 / k`,`= 0.693 / ${fmt(k,3)} = ${fmt(ans,1)} s`]}; } },
 {chap:"x12p3", title:"Ohm's law and power",
  make(){ const V=rnd(2,24,1), R=rnd(2,40,1), I=V/R, P=V*I;
    return {q:`A resistor of ${fmt(R,1)} ohm is connected across ${fmt(V,0)} V. Find the current and the power.`,
      ans:I, unit:"A", dp:3, steps:[`I = V/R = ${fmt(V,0)} / ${fmt(R,1)} = ${fmt(I,3)} A`,`P = V I = ${fmt(V,0)} x ${fmt(I,3)} = ${fmt(P,2)} W`]}; } },
 {chap:"x12p9", title:"Thin lens formula",
  make(){ const f=rnd(5,30,1); let u=rnd(-60,-10,1); while(Math.abs(Math.abs(u)-f)<2) u=rnd(-60,-10,1); const v=1/(1/f+1/u);
    return {q:`An object is placed ${Math.abs(u)} cm in front of a converging lens of focal length ${fmt(f,0)} cm. Where is the image?`,
      ans:Math.abs(v), unit:"cm on the other side", dp:2, steps:[`1/v - 1/u = 1/f with u = -${Math.abs(u)}`,`1/v = 1/${fmt(f,0)} + 1/(${fmt(u,0)}) = ${fmt(1/f+1/u,5)}`,`v = ${fmt(v,2)} cm`]}; } },
 {chap:"x11c1", title:"Mole concept",
  make(){ const m=rnd(2,50,1), M=pick([18,44,32,64,80]);
    return {q:`How many moles are there in ${m} g of a substance of molar mass ${M} g/mol?`,
      ans:m/M, unit:"mol", dp:3, steps:[`n = mass / molar mass = ${m} / ${M} = ${fmt(m/M,3)} mol`]}; } },
 {chap:"x11p6", title:"Work-energy theorem",
  make(){ const m=rnd(1,10,0.5), u=rnd(0,5,1), v=rnd(6,20,1), W=0.5*m*(v*v-u*u);
    return {q:`A body of mass ${fmt(m,1)} kg speeds up from ${fmt(u,0)} m/s to ${fmt(v,0)} m/s. Find the work done on it.`,
      ans:W, unit:"J", dp:1, steps:[`W = 1/2 m (v^2 - u^2)`,`= 0.5 x ${fmt(m,1)} x (${fmt(v*v,0)} - ${fmt(u*u,0)}) = ${fmt(W,1)} J`]}; } }
];
