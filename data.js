/* Lock In — syllabus, teachers and video map.
   Video links and durations were verified live on 24 Dec 2026.
   A chapter can carry more than one link: v = primary, alt = swap. */
const YT = {
  rakshak:{name:"Rakshak Sir", channel:"Physics Wallah", url:"https://www.youtube.com/@RakshakSirScience"},
  ncert:  {name:"NCERT Wallah", channel:"NCERT Wallah", url:"https://www.youtube.com/@NCERTWallahPW"}
};

const SUBJECTS = [
{ id:"xii-phy", cls:12, name:"Physics", short:"Phy", teacher:"rakshak", chapters:[
  {id:"x12p1", n:1, name:"Electric Charges and Fields", v:"https://www.youtube.com/watch?v=oROKtbRr8R0", min:142, topics:["Coulombs law and superposition", "Electric field and field lines", "Dipoles and torque", "Gauss law and its applications"]},
  {id:"x12p2", n:2, name:"Electrostatic Potential and Capacitance", v:"https://www.youtube.com/watch?v=IhJSYCxnfRY", min:158, topics:["Potential and potential energy", "Equipotential surfaces", "Capacitors and dielectrics", "Combinations and energy stored"]},
  {id:"x12p3", n:3, name:"Current Electricity", v:"https://www.youtube.com/watch?v=t-yynBAts_I", min:115, topics:["Current, drift velocity and Ohms law", "Resistivity and temperature", "Cells, emf and internal resistance", "Kirchhoff, Wheatstone and potentiometer"]},
  {id:"x12p4", n:4, name:"Moving Charges and Magnetism", v:"https://www.youtube.com/watch?v=HzJJPawIeAY", min:112},
  {id:"x12p5", n:5, name:"Magnetism and Matter", v:"https://www.youtube.com/watch?v=bQOjV6MvLKI", min:68},
  {id:"x12p6", n:6, name:"Electromagnetic Induction", v:"https://www.youtube.com/watch?v=aTjbtdSDCj4", min:86},
  {id:"x12p7", n:7, name:"Alternating Current", v:"https://www.youtube.com/watch?v=-1hsgRyikUI", min:116},
  {id:"x12p8", n:8, name:"Electromagnetic Waves", v:"https://www.youtube.com/watch?v=VGIDY7xj3Bw", min:68},
  {id:"x12p9", n:9, name:"Ray Optics and Optical Instruments", v:"https://www.youtube.com/watch?v=n6ciKPywK5A", min:262, topics:["Reflection and spherical mirrors", "Refraction, lenses and lensmaker", "Prism and dispersion", "Optical instruments"]},
  {id:"x12p10", n:10, name:"Wave Optics", v:"https://www.youtube.com/watch?v=UBm9vtHh8U4", min:101},
  {id:"x12p11", n:11, name:"Dual Nature of Radiation and Matter", v:"https://www.youtube.com/watch?v=y96vJ5HY6Os", min:94},
  {id:"x12p12", n:12, name:"Atoms", v:"https://www.youtube.com/watch?v=AObcy2Hq0GA", min:110},
  {id:"x12p13", n:13, name:"Nuclei", v:"https://www.youtube.com/watch?v=AObcy2Hq0GA", min:110},
  {id:"x12p14", n:14, name:"Semiconductor Electronics", v:"https://www.youtube.com/watch?v=77NR5rNMpMk", min:106},
  {id:"x12p15", n:15, name:"Communication Systems (Unit X)", min:0, noVideo:true, note:"In the AHSEC syllabus but dropped from current NCERT. No free lecture exists. Read the derivations from the AHSEC list and do the two standard numericals."}
]},
{ id:"xii-chem", cls:12, name:"Chemistry", short:"Chem", teacher:"ncert", chapters:[
  {id:"x12c1", n:1, name:"Solutions", v:"https://www.youtube.com/watch?v=rAchBEU49SQ", min:178, topics:["Concentration terms", "Raoults law and ideal solutions", "Colligative properties", "vant Hoff factor and abnormal mass"]},
  {id:"x12c2", n:2, name:"Electrochemistry", v:"https://www.youtube.com/watch?v=5A5dbVrEjgU", min:176, topics:["Conductance and Kohlrauschs law", "Nernst equation and equilibrium", "Batteries and fuel cells", "Corrosion and electrolysis"]},
  {id:"x12c3", n:3, name:"Chemical Kinetics", v:"https://www.youtube.com/watch?v=C0ctzb1sQoo", min:152},
  {id:"x12c4", n:4, name:"The d- and f-Block Elements", v:"https://www.youtube.com/watch?v=Dj2UQIqlETs", min:180, weak:true, note:"Only a 17-minute revision exists for free. Treat the NCERT chapter text as the lecture."},
  {id:"x12c5", n:5, name:"Coordination Compounds", v:"https://www.youtube.com/watch?v=RgEnbei373Q", min:220},
  {id:"x12c6", n:6, name:"Haloalkanes and Haloarenes", v:"https://www.youtube.com/watch?v=WHo2rNLDKUU", min:176},
  {id:"x12c7", n:7, name:"Alcohols, Phenols and Ethers", v:"https://www.youtube.com/watch?v=p5m6oUmk2DE", min:193},
  {id:"x12c8", n:8, name:"Aldehydes, Ketones and Carboxylic Acids", v:"https://www.youtube.com/watch?v=uxZlQlbrvmw", min:263},
  {id:"x12c9", n:9, name:"Amines", v:"https://www.youtube.com/watch?v=_ICiy7jCaCQ", min:158},
  {id:"x12c10", n:10, name:"Biomolecules", v:"https://www.youtube.com/watch?v=9redLLL_Lcc", min:136}
]},
{ id:"xii-math", cls:12, name:"Mathematics", short:"Math", teacher:"ncert", chapters:[
  {id:"x12m1", n:1, name:"Relations and Functions", v:"https://www.youtube.com/watch?v=rLYjmFOzk2s", min:52},
  {id:"x12m2", n:2, name:"Inverse Trigonometric Functions", v:"https://www.youtube.com/watch?v=jbKP5N4apOY", min:156},
  {id:"x12m3", n:3, name:"Matrices", v:"https://www.youtube.com/watch?v=4e4xqoYdylo", min:298, topics:["Types and operations on matrices", "Transpose and symmetric matrices", "Elementary operations and inverse"]},
  {id:"x12m4", n:4, name:"Determinants", v:"https://www.youtube.com/watch?v=TwLTfGCJ0l0", min:266},
  {id:"x12m5", n:5, name:"Continuity and Differentiability", v:"https://www.youtube.com/watch?v=PBg4P0XFtXo", min:344, topics:["Continuity", "Differentiability", "Derivatives, chain and implicit", "Rolle and Lagrange mean value theorems"]},
  {id:"x12m6", n:6, name:"Application of Derivatives", v:"https://www.youtube.com/watch?v=m2TSPZOTw50", min:349},
  {id:"x12m7", n:7, name:"Integrals", v:"https://www.youtube.com/watch?v=9tMBIT-O77o", min:103},
  {id:"x12m8", n:8, name:"Application of Integrals", v:"https://www.youtube.com/watch?v=YAdRd9ErCz8", min:140},
  {id:"x12m9", n:9, name:"Differential Equations", v:"https://www.youtube.com/watch?v=_RikqAm6RA0", min:105},
  {id:"x12m10", n:10, name:"Vector Algebra", v:"https://www.youtube.com/watch?v=u_kYr_rVK9E", min:285},
  {id:"x12m11", n:11, name:"Three Dimensional Geometry", v:"https://www.youtube.com/watch?v=O0f_dfOl4S4", min:253},
  {id:"x12m12", n:12, name:"Linear Programming", v:"https://www.youtube.com/watch?v=ftSbCp2i1y4", min:136},
  {id:"x12m13", n:13, name:"Probability", v:"https://www.youtube.com/watch?v=oqQDUjpI4BU", min:288}
]},
{ id:"xi-phy", cls:11, name:"Physics", short:"Phy", teacher:"rakshak", chapters:[
  {id:"x11p1", n:1, name:"Physical World", min:0, skipped:true, note:"Zero marks in the AHSEC scheme. Listed so nothing looks missing."},
  {id:"x11p2", n:2, name:"Units and Measurements", v:"https://www.youtube.com/watch?v=fLeufnY1AwU", min:262},
  {id:"x11p3", n:3, name:"Motion in a Straight Line", v:"https://www.youtube.com/watch?v=m8dx27hc5Q0", min:245},
  {id:"x11p4", n:4, name:"Motion in a Plane", v:"https://www.youtube.com/watch?v=WM_H3b6wOKc", min:207},
  {id:"x11p5", n:5, name:"Laws of Motion", v:"https://www.youtube.com/watch?v=-t7wCNnJATc", min:165, topics:["Newtons laws and inertia", "Momentum, impulse and conservation", "Friction", "Circular motion and banking"]},
  {id:"x11p6", n:6, name:"Work, Energy and Power", v:"https://www.youtube.com/watch?v=vv5aBiAzREk", min:180},
  {id:"x11p7", n:7, name:"System of Particles and Rotational Motion", v:"https://www.youtube.com/watch?v=YkVZhoLQrMc", min:182},
  {id:"x11p8", n:8, name:"Gravitation", v:"https://www.youtube.com/watch?v=ho6IgTr8xi0", min:189},
  {id:"x11p9", n:9, name:"Mechanical Properties of Solids", v:"https://www.youtube.com/watch?v=OSAu4rXK4GE", min:98},
  {id:"x11p10", n:10, name:"Mechanical Properties of Fluids", v:"https://www.youtube.com/watch?v=N_hDDngtdzM", min:283},
  {id:"x11p11", n:11, name:"Thermal Properties of Matter", v:"https://www.youtube.com/watch?v=7GMpJNCRxac", min:142},
  {id:"x11p12", n:12, name:"Thermodynamics", v:"https://www.youtube.com/watch?v=_e76AMNkKOk", min:145},
  {id:"x11p13", n:13, name:"Kinetic Theory", v:"https://www.youtube.com/watch?v=2X7XcinHjl8", min:120},
  {id:"x11p14", n:14, name:"Oscillations", v:"https://www.youtube.com/watch?v=eL7s6QvvY7k", min:136},
  {id:"x11p15", n:15, name:"Waves", v:"https://www.youtube.com/watch?v=qrJJMbGZazg", min:161}
]},
{ id:"xi-chem", cls:11, name:"Chemistry", short:"Chem", teacher:"ncert", chapters:[
  {id:"x11c1", n:1, name:"Some Basic Concepts of Chemistry", v:"https://www.youtube.com/watch?v=nZ195kh7V8k", min:410},
  {id:"x11c2", n:2, name:"Structure of Atom", v:"https://www.youtube.com/watch?v=yMPNzINbwXg", min:238},
  {id:"x11c3", n:3, name:"Classification of Elements and Periodicity", v:"https://www.youtube.com/watch?v=3jvKTB9qVNo", min:434},
  {id:"x11c4", n:4, name:"Chemical Bonding and Molecular Structure", v:"https://www.youtube.com/watch?v=a9Bh5YDDT6w", min:302},
  {id:"x11c5", n:5, name:"Thermodynamics", v:"https://www.youtube.com/watch?v=_e76AMNkKOk", min:145},
  {id:"x11c6", n:6, name:"Equilibrium", v:"https://www.youtube.com/watch?v=3nErpCOQB9Y", min:216, topics:["Equilibrium constants", "Le Chatelier and shifts", "Acids, bases, pH and buffers", "Solubility product"]},
  {id:"x11c7", n:7, name:"Redox Reactions", v:"https://www.youtube.com/watch?v=pR9FmbmZ8ic", min:198},
  {id:"x11c8", n:8, name:"Organic Chemistry: Basic Principles", v:"https://www.youtube.com/watch?v=xAI7Tj6N9Fw", min:238},
  {id:"x11c9", n:9, name:"Hydrocarbons", v:"https://www.youtube.com/watch?v=xzN_SZ_AWLw", min:170}
]},
{ id:"xi-math", cls:11, name:"Mathematics", short:"Math", teacher:"ncert", chapters:[
  {id:"x11m1", n:1, name:"Sets", v:"https://www.youtube.com/watch?v=jsNB2MqPJ_Y", min:134},
  {id:"x11m2", n:2, name:"Relations and Functions", v:"https://www.youtube.com/watch?v=aWh0cMksTPc", min:122},
  {id:"x11m3", n:3, name:"Trigonometric Functions", v:"https://www.youtube.com/watch?v=PlrvWjFoDz4", min:155},
  {id:"x11m4", n:4, name:"Complex Numbers and Quadratic Equations", v:"https://www.youtube.com/watch?v=DXF5gUZjDwU", min:102},
  {id:"x11m5", n:5, name:"Linear Inequalities", v:"https://www.youtube.com/watch?v=6Jwf1u7Q75M", min:68},
  {id:"x11m6", n:6, name:"Permutations and Combinations", v:"https://www.youtube.com/watch?v=vBhi-nco26o", min:148},
  {id:"x11m7", n:7, name:"Binomial Theorem", v:"https://www.youtube.com/watch?v=VHMmkzvSWNE", min:115},
  {id:"x11m8", n:8, name:"Sequences and Series", v:"https://www.youtube.com/watch?v=GpIrGtev130", min:137},
  {id:"x11m9", n:9, name:"Straight Lines", v:"https://www.youtube.com/watch?v=guYhVnACdTk", min:164},
  {id:"x11m10", n:10, name:"Conic Sections", v:"https://www.youtube.com/watch?v=U2ukhDk69ro", min:145},
  {id:"x11m11", n:11, name:"Introduction to Three Dimensional Geometry", min:59},
  {id:"x11m12", n:12, name:"Limits and Derivatives", v:"https://www.youtube.com/watch?v=oChUx5m7X7Y", min:153},
  {id:"x11m13", n:13, name:"Statistics", v:"https://www.youtube.com/watch?v=91wlgQia_Is", min:125},
  {id:"x11m14", n:14, name:"Probability", v:"https://www.youtube.com/watch?v=lO5sRK0c_A8", min:128}
]}
];



const EXAMS = {
  boards:{label:"Boards", date:"2027-03-16T13:30:00+05:30", note:"HS 2nd year papers begin, 1:30-4:30 PM afternoon slot"},
  cee:{label:"CEE 2027", date:"2027-04-25T11:00:00+05:30", note:"11:00–14:00, 120 questions, +4/−1"}
};
