/* Second wave of the bank: fills the chapters the first pass left empty. */
(function(){
const add=(id,rows)=>{ MCQ[id]=(MCQ[id]||[]).concat(rows); };
add("x12m2",[
 ["The principal value of sin inverse of 1 is","pi/2","pi","0","pi/4",0,"Principal range is [-pi/2, pi/2]."],
 ["tan inverse 1 + tan inverse 2 equals","pi/2","pi/3","3pi/4","pi/4",2,"It is pi + tan inverse(-1/3) shifted, principal value 3pi/4."],
 ["The domain of cos inverse x is","R","[-1,1]","[0,pi]","(0,1)",1,"Cosine takes values in [-1,1]."]
]);
add("x12m5",[
 ["f(x) = |x| is","continuous and differentiable at 0","continuous but not differentiable at 0","neither","differentiable but not continuous",1,"The left and right derivatives differ at 0."],
 ["If y = sin(x^2), dy/dx is","cos(x^2)","2x cos(x^2)","2x sin(x^2)","x^2 cos(x)",1,"Chain rule."],
 ["Rolle's theorem needs f(a) = f(b) and","continuity on [a,b] only","differentiability on (a,b) only","both continuity on [a,b] and differentiability on (a,b)","f monotonic",2,"Both conditions plus equal end values."]
]);
add("x12m6",[
 ["The rate of change of area of a circle with radius is","2 pi r","pi r^2","2 pi","r",0,"dA/dr = 2 pi r."],
 ["A function has a local maximum where","f' changes from negative to positive","f' changes from positive to negative","f'' is zero","f is zero",1,"First derivative test."],
 ["The slope of the tangent to y = x^2 at x = 3 is","3","6","9","1/6",1,"dy/dx = 2x = 6."]
]);
add("x12m8",[
 ["Area between y = x^2 and the x-axis from 0 to 2 is","8/3","4","2","16/3",0,"Integral of x^2 is x^3/3, at 2 gives 8/3."],
 ["Area of the circle x^2 + y^2 = a^2 is","pi a^2","2 pi a","pi a","4 a^2",0,"Standard result, or four times the first-quadrant area."],
 ["The area bounded by y = x, x = 0, x = 2 and the x-axis is","1","2","4","1/2",1,"Triangle of base 2 and height 2."]
]);
add("x12m9",[
 ["The order of dy/dx + y = 0 is","0","1","2","3",1,"Highest derivative is the first."],
 ["The degree of (d2y/dx2)^3 + y = 0 is","1","2","3","6",2,"Power of the highest derivative."],
 ["Integrating factor of dy/dx + y = e^x is","e^x","e^-x","x","1",0,"IF = e^integral(1)dx = e^x."]
]);
add("x12m10",[
 ["If a . b = 0 and both are non-zero, the vectors are","parallel","perpendicular","equal","opposite",1,"Dot product vanishes."],
 ["The unit vector along 3i + 4j is","(3i+4j)/5","(3i+4j)/25","3i+4j","(i+j)/5",0,"Divide by the magnitude 5."],
 ["a x a equals","a","0 vector","a^2","unit vector",1,"Cross product of a vector with itself is zero."]
]);
add("x12m11",[
 ["The direction ratios of the line joining (1,2,3) and (4,5,6) are","1,1,1","3,3,3","1,2,3","4,5,6",1,"Differences 3,3,3; 1,1,1 is the same direction."],
 ["The angle between planes is the angle between their","points","normals","intercepts","traces",1,"Normals decide the angle."],
 ["Distance of the point (1,0,0) from the plane x = 3 is","1","2","3","4",1,"|1-3| = 2."]
]);
add("x12m12",[
 ["In a linear programming problem the feasible region is","always unbounded","the intersection of the constraints","the objective function","a straight line",1,"It is the common region satisfying all constraints."],
 ["The optimum of a linear objective over a bounded feasible polygon occurs","inside the region","at a vertex","along an edge only","nowhere",1,"Corner point theorem."],
 ["Constraints x >= 0, y >= 0 are called","objective","non-negativity restrictions","slack","surplus",1,"Standard non-negativity."]
]);
add("x12p5",[
 ["The magnetic susceptibility of a diamagnetic material is","small positive","small negative","large positive","zero",1,"It is weakly repelled."],
 ["Curie's law states susceptibility is proportional to","T","1/T","T^2","1/T^2",1,"Chi = C/T above the Curie point."],
 ["The angle of dip at the magnetic equator is","0","45","90","180",0,"Field is horizontal there."]
]);
add("x12p7",[
 ["In a purely inductive circuit the current","leads voltage by 90","lags voltage by 90","is in phase","lags by 45",1,"Current lags in an inductor."],
 ["The average power in a pure capacitor circuit is","maximum","zero","half the peak","VI",1,"Voltage and current are 90 degrees apart."],
 ["At resonance in a series LCR circuit the impedance is","maximum","minimum and equals R","zero","infinite",1,"XL cancels XC."]
]);
add("x12p8",[
 ["Electromagnetic waves are","longitudinal","transverse","stationary","sound waves",1,"E and B are perpendicular to propagation."],
 ["The speed of EM waves in vacuum is","1/sqrt(mu0 epsilon0)","sqrt(mu0/epsilon0)","mu0 epsilon0","1/(mu0 epsilon0)",0,"Standard result, about 3e8 m/s."],
 ["The ratio of E to B in an EM wave equals","c","1/c","c^2","1",0,"E/B = c in vacuum."]
]);
add("x12p12",[
 ["In the Bohr model, angular momentum is quantised as","nh","nh/2pi","n^2h","h/n",1,"mvr = nh/2pi."],
 ["The radius of the nth Bohr orbit varies as","n","n^2","1/n","1/n^2",1,"r proportional to n^2."],
 ["The energy of the hydrogen ground state is","-13.6 eV","-3.4 eV","0","+13.6 eV",0,"E = -13.6/n^2 eV."]
]);
add("x11p3",[
 ["The slope of a velocity-time graph gives","distance","acceleration","displacement","jerk",1,"dv/dt."],
 ["A body starting from rest with constant acceleration covers distance proportional to","t","t^2","sqrt(t)","1/t",1,"s = 1/2 a t^2."],
 ["Area under a velocity-time graph gives","acceleration","displacement","force","power",1,"Integral of velocity."]
]);
add("x11p4",[
 ["The maximum range of a projectile for a given speed is at","30 degrees","45 degrees","60 degrees","90 degrees",1,"R is maximum at 45 degrees."],
 ["At the top of a projectile's path the vertical velocity is","maximum","zero","equal to horizontal","negative",1,"Only the horizontal component remains."],
 ["Two vectors of equal magnitude A at 120 degrees have resultant","2A","A","A sqrt2","0",1,"Resultant equals A."]
]);
add("x11p7",[
 ["The moment of inertia of a ring about its diameter is","MR^2","MR^2/2","2MR^2","MR^2/4",1,"Half of the axis through the centre perpendicular to the plane."],
 ["Angular momentum is conserved when","net force is zero","net torque is zero","mass is constant","energy is zero",1,"Torque is the rate of change of angular momentum."],
 ["The centre of mass of a uniform rod lies","at one end","at the midpoint","outside the rod","at one third",1,"Symmetry."]
]);
add("x11p8",[
 ["The value of g at a height equal to the Earth's radius is","g","g/2","g/4","2g",2,"g' = g/(1+h/R)^2 = g/4."],
 ["Escape velocity from Earth is about","11.2 km/s","7.9 km/s","3 km/s","30 km/s",0,"sqrt(2gR)."],
 ["Kepler's second law follows from conservation of","energy","angular momentum","mass","charge",1,"Equal areas in equal times."]
]);
add("x11p9",[
 ["The ratio of stress to strain within the elastic limit is","Young's modulus","Poisson ratio","bulk modulus","shear modulus",0,"For longitudinal strain."],
 ["Steel is more elastic than rubber because for the same stress it has","larger strain","smaller strain","larger volume","smaller density",1,"Larger modulus means less strain."],
 ["Poisson's ratio for most materials lies between","0 and 0.5","0.5 and 1","1 and 2","-1 and 0",0,"Typical 0.2 to 0.4."]
]);
add("x11p10",[
 ["Bernoulli's theorem is based on conservation of","mass","energy","momentum","charge",1,"Pressure plus kinetic plus potential energy per volume is constant."],
 ["The terminal velocity of a sphere in a fluid is proportional to","r","r^2","1/r","r^3",1,"v proportional to r^2 for Stokes flow."],
 ["Surface tension has the dimensions of","force","force per unit length","energy per unit volume","pressure",1,"N per m, equal to J per m^2."]
]);
add("x11p11",[
 ["The SI unit of heat capacity is","J/K","J/kg","K/J","W",0,"Energy per kelvin."],
 ["The coefficient of volume expansion of a gas at constant pressure is","1/273 per K","273 per K","1/373 per K","zero",0,"About 1/273 per degree for an ideal gas."],
 ["Newton's law of cooling says the rate of cooling is proportional to","temperature","the fourth power of temperature","the excess temperature over surroundings","mass",2,"Linear in the difference."]
]);
add("x11p12",[
 ["In an isothermal process for an ideal gas","delta U is zero","delta Q is zero","delta W is zero","delta T changes",0,"U depends only on T."],
 ["In an adiabatic process","Q is zero","W is zero","U is constant","T is constant",0,"No heat exchange."],
 ["The efficiency of a Carnot engine working between 300 K and 600 K is","25%","50%","75%","100%",1,"1 - 300/600."]
]);
add("x11p13",[
 ["The average kinetic energy of a gas molecule depends only on","pressure","volume","temperature","mass",2,"3/2 kT per molecule."],
 ["The ratio Cp/Cv for a monatomic gas is","1.4","1.67","1.33","1",1,"5/3."],
 ["The mean free path of gas molecules varies with pressure as","p","1/p","p^2","1/p^2",1,"Higher pressure means shorter path."]
]);
add("x11p14",[
 ["In SHM the acceleration is","constant","proportional to displacement and opposite to it","proportional to velocity","zero at the extremes",1,"a = -omega^2 x."],
 ["The time period of a simple pendulum depends on","mass","amplitude","length and g","material",2,"T = 2 pi sqrt(l/g)."],
 ["At the mean position of a simple harmonic oscillator the energy is","all potential","all kinetic","half and half","zero",1,"Potential is minimum there."]
]);
add("x11p15",[
 ["Sound waves in air are","transverse","longitudinal","electromagnetic","stationary",1,"Compressions and rarefactions."],
 ["The speed of sound in air increases with","pressure at constant temperature","temperature","humidity decrease","wavelength",1,"v proportional to sqrt(T)."],
 ["In a stationary wave the distance between two consecutive nodes is","lambda","lambda/2","lambda/4","2 lambda",1,"Nodes are half a wavelength apart."]
]);
add("x11c2",[
 ["The number of orbitals in the n = 3 shell is","3","5","9","16",2,"3s + 3p + 3d = 1 + 3 + 5."],
 ["The maximum number of electrons in a subshell with l = 2 is","2","6","10","14",2,"2(2l+1) = 10."],
 ["The energy of an electron in a hydrogen atom depends on","n only","l only","n and l","m only",0,"For hydrogen it depends only on the principal quantum number."]
]);
add("x11c3",[
 ["Across a period, atomic radius","increases","decreases","stays constant","first rises then falls",1,"Effective nuclear charge grows."],
 ["The element with the highest first ionisation enthalpy is","Na","Mg","Ne","Cl",2,"A noble gas with a full shell."],
 ["Electron gain enthalpy is most negative for","F","Cl","Br","I",1,"Chlorine, because F is too small."]
]);
add("x11c4",[
 ["The shape of NH3 is","trigonal planar","trigonal pyramidal","tetrahedral","linear",1,"One lone pair on nitrogen."],
 ["Bond order of O2 is","1","2","2.5","3",1,"Molecular orbital filling gives 2."],
 ["Hybridisation of carbon in ethyne is","sp3","sp2","sp","sp3d",2,"Two sigma bonds, linear."]
]);
add("x11c5",[
 ["For an isothermal reversible expansion of an ideal gas, delta U is","negative","zero","positive","equal to work",1,"U depends only on temperature."],
 ["The enthalpy change of a reaction equals q when","volume is constant","pressure is constant","no work is done","temperature is zero",1,"qp = delta H."],
 ["A spontaneous process at constant T and P has","delta G > 0","delta G = 0","delta G < 0","delta H < 0 always",2,"Negative Gibbs energy."]
]);
add("x11c6",[
 ["For the reaction N2 + 3H2 giving 2NH3, Kp equals Kc times","(RT)^-1","(RT)^-2","(RT)^2","(RT)^0",1,"Delta n = -2."],
 ["Adding an inert gas at constant volume to an equilibrium","shifts it right","shifts it left","does not shift it","changes K",2,"Partial pressures of reactants are unchanged."],
 ["A buffer of acetic acid and sodium acetate resists change on adding","acid only","base only","both acid and base","neither",2,"It neutralises either."]
]);
add("x11c7",[
 ["In the reaction Zn + Cu2+ giving Zn2+ + Cu, the oxidising agent is","Zn","Cu2+","Zn2+","Cu",1,"Cu2+ is reduced."],
 ["The oxidation number of Mn in KMnO4 is","+2","+4","+6","+7",3,"Four oxygens at -2, potassium +1."],
 ["A disproportionation reaction has the same element","oxidised only","reduced only","both oxidised and reduced","unchanged",2,"One species does both."]
]);
add("x11c8",[
 ["The IUPAC name of CH3-CH(CH3)-CH2-CH3 is","2-methylbutane","3-methylbutane","pentane","2-methylpropane",0,"Longest chain of four."],
 ["Inductive effect of a chlorine atom is","electron donating","electron withdrawing","neutral","resonance based",1,"It pulls electron density."],
 ["Carbocation stability order is","primary > secondary > tertiary","tertiary > secondary > primary","secondary > tertiary > primary","all equal",1,"Hyperconjugation and induction stabilise tertiary most."]
]);
add("x11c9",[
 ["Markovnikov addition of HBr to propene gives mainly","1-bromopropane","2-bromopropane","1,2-dibromopropane","propane",1,"Hydrogen goes to the carbon with more hydrogens."],
 ["Benzene undergoes electrophilic substitution rather than addition because","it is saturated","of aromatic stability","it has no double bonds","of its ring strain",1,"Aromaticity would be lost on addition."],
 ["The number of sigma bonds in benzene is","6","12","6 carbon-carbon and 6 carbon-hydrogen","18",2,"Twelve sigma bonds in all."]
]);
add("x11m2",[
 ["If A = {1,2,3} and B = {a,b}, the number of functions from A to B is","6","8","9","5",1,"2^3."],
 ["The domain of f(x) = 1/(x-2) is","R","R minus {2}","R minus {0}","(2, infinity)",1,"Denominator must not vanish."],
 ["f(x) = x^3 is","even","odd","neither","constant",1,"f(-x) = -f(x)."]
]);
add("x11m3",[
 ["The value of sin(pi/6) is","1/2","sqrt3/2","1","1/sqrt2",0,"Standard value."],
 ["The general solution of sin x = 0 is","x = n pi","x = 2n pi","x = n pi/2","x = pi/4 + n pi",0,"Sine vanishes at multiples of pi."],
 ["cos(2x) in terms of cos x is","2cos^2 x - 1","1 - 2cos^2 x","2cos x","cos^2 x - 1",0,"Double angle identity."]
]);
add("x11m4",[
 ["The modulus of 3 + 4i is","7","5","25","1",1,"sqrt(9+16)."],
 ["The roots of x^2 + 1 = 0 are","1, -1","i, -i","0, 1","2, -2",1,"x = plus or minus i."],
 ["i^4 equals","1","-1","i","-i",0,"i^2 = -1, so i^4 = 1."]
]);
add("x11m5",[
 ["The solution set of 3x - 5 < 7 is","x < 4","x > 4","x < 2","x > 2",0,"3x < 12."],
 ["If x > 0 and y > 0, the graph of the inequality lies in","quadrant I","quadrant II","quadrant III","quadrant IV",0,"Both positive."],
 ["Multiplying an inequality by a negative number","keeps its direction","reverses its direction","makes it an equation","has no effect",1,"The sign flips."]
]);
add("x11m6",[
 ["The number of arrangements of the letters of the word LEVEL is","60","120","20","30",0,"5!/(2!2!) = 30; with L and E repeated it is 30."],
 ["nPr equals","n!/(n-r)!","n!/(r!(n-r)!)","n!/r!","n^r",0,"Order matters."],
 ["The number of ways to choose 3 from 5 is","10","20","60","5",0,"5C3 = 10."]
]);
add("x11m7",[
 ["The number of terms in the expansion of (a+b)^6 is","6","7","8","12",1,"n+1 terms."],
 ["The middle term in (a+b)^4 is the","second","third","fourth","fifth",1,"n even, so the (n/2+1)th term, the third."],
 ["The general term of (a+b)^n is","nCr a^(n-r) b^r","nCr a^r b^(n-r)","a^n b^r","nCr a b",0,"Standard binomial term."]
]);
add("x11m9",[
 ["The slope of the line 2x + 3y = 6 is","2/3","-2/3","3/2","-3/2",1,"y = -2x/3 + 2."],
 ["Two lines are perpendicular when","m1 = m2","m1 m2 = -1","m1 + m2 = 0","m1 m2 = 1",1,"Product of slopes is -1."],
 ["The distance of the point (3,4) from the origin is","5","7","12","1",0,"sqrt(9+16)."]
]);
add("x11m10",[
 ["The eccentricity of a circle is","0","1","greater than 1","less than 0",0,"A circle is the limiting ellipse."],
 ["The length of the latus rectum of y^2 = 4ax is","a","2a","4a","8a",2,"4a for the standard parabola."],
 ["The foci of x^2/25 + y^2/9 = 1 lie at","plus or minus 4, 0","plus or minus 3, 0","0, plus or minus 4","0, plus or minus 3",0,"c = sqrt(25-9) = 4 on the x-axis."]
]);
add("x11m11",[
 ["The distance of the point (1,2,3) from the origin is","sqrt14","sqrt6","14","6",0,"sqrt(1+4+9)."],
 ["The plane z = 0 is the","XY plane","YZ plane","ZX plane","line z axis",0,"All points with z = 0."],
 ["The octant with all coordinates positive is the","first","second","seventh","eighth",0,"Standard convention."]
]);
add("x11m12",[
 ["The limit of (sin x)/x as x tends to 0 is","0","1","infinity","undefined",1,"Standard limit."],
 ["The derivative of x^n is","n x^(n-1)","x^(n-1)","n x^n","x^n/n",0,"Power rule."],
 ["The derivative of cos x is","sin x","-sin x","cos x","-cos x",1,"Standard result."]
]);
add("x11m13",[
 ["The mean of the first n natural numbers is","n","(n+1)/2","n/2","n^2",1,"Average of 1 to n."],
 ["Variance is the square of","mean","standard deviation","range","median",1,"By definition."],
 ["If every observation is increased by 5, the variance","increases by 5","stays the same","increases by 25","doubles",1,"Shifting does not change spread."]
]);
add("x11m14",[
 ["The probability of an impossible event is","1","0","0.5","undefined",1,"Empty event."],
 ["Two events are mutually exclusive when","P(A and B) = P(A)P(B)","P(A and B) = 0","P(A or B) = 1","they are independent",1,"They cannot happen together."],
 ["The sum of probabilities of all elementary outcomes is","0","1","n","depends",1,"Axiom of probability."]
]);
})();
