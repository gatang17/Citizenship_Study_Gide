/* ==========================================================================
   questions.js — Banco oficial de 100 preguntas de cívica (USCIS)
   ==========================================================================
   Cada pregunta se presenta en INGLÉS (el idioma real del examen).
   La explicación (por qué es correcta / incorrecta) se muestra en ESPAÑOL
   después de responder — no es una traducción literal de la pregunta.

   dynamic: null | "president" | "vp" | "speaker" | "chiefJustice" |
            "senator" | "governor" | "capital"
   Estos campos se completan en tiempo real con assets/states.js
   según el estado que elijas y los datos nacionales actuales.
   ========================================================================== */

const QUESTIONS = [
// ---------------------------------------------------------------------
// AMERICAN GOVERNMENT — A. Principles of American Democracy
// ---------------------------------------------------------------------
{ id:1, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What is the supreme law of the land?`,
  correct:`the Constitution`,
  distractors:[`the Declaration of Independence`,`the Bill of Rights`,`the Federalist Papers`],
  es:`La Constitución es la ley suprema del país: ninguna ley estatal o federal puede contradecirla. La Declaración de Independencia (1776) solo anunció la separación de Gran Bretaña, no creó un sistema de gobierno; y la Carta de Derechos son apenas las primeras 10 enmiendas DENTRO de la Constitución, no un documento aparte.` },

{ id:2, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What does the Constitution do?`,
  correct:`sets up the government`,
  distractors:[`declares war on other nations`,`collects federal taxes directly`,`elects the President`],
  es:`La Constitución establece (crea) el gobierno: define sus tres poderes (legislativo, ejecutivo y judicial) y protege los derechos básicos de las personas. No es la Constitución la que declara guerras o cobra impuestos directamente; eso lo hacen las ramas del gobierno que ella misma organiza.` },

{ id:3, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`The idea of self-government is in the first three words of the Constitution. What are these words?`,
  correct:`We the People`,
  distractors:[`In God We Trust`,`Life, Liberty`,`One Nation`],
  es:`La Constitución comienza con "We the People" (Nosotros, el Pueblo), mostrando que el poder del gobierno viene del pueblo, no de un rey. "In God We Trust" es el lema nacional (aparece en el dinero), no el inicio de la Constitución.` },

{ id:4, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What is an amendment?`,
  correct:`a change (or addition) to the Constitution`,
  distractors:[`a law passed by a state legislature`,`a decision made by the Supreme Court`,`a treaty signed with another country`],
  es:`Una "amendment" (enmienda) es un cambio o adición formal a la Constitución. Las decisiones de la Corte Suprema son interpretaciones de la ley, no cambios al texto constitucional en sí; y las leyes estatales no modifican la Constitución federal.` },

{ id:5, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What do we call the first ten amendments to the Constitution?`,
  correct:`the Bill of Rights`,
  distractors:[`the Federalist Papers`,`the Preamble`,`the Articles of Confederation`],
  es:`Las primeras 10 enmiendas, ratificadas en 1791, se llaman la "Bill of Rights" (Carta de Derechos) porque protegen libertades individuales como la de expresión y religión. Los "Federalist Papers" fueron ensayos escritos para promover la ratificación de la Constitución, no una parte de ella.` },

{ id:6, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What is one right or freedom from the First Amendment?`,
  correct:`speech`,
  distractors:[`bear arms`,`vote`,`a speedy trial`],
  es:`La Primera Enmienda protege: expresión (speech), religión, prensa, reunión (assembly) y petición al gobierno. "Portar armas" (bear arms) es la Segunda Enmienda; el derecho a un juicio rápido es la Sexta.` },

{ id:7, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`How many amendments does the Constitution have?`,
  correct:`twenty-seven (27)`,
  distractors:[`ten (10)`,`fifty (50)`,`thirteen (13)`],
  es:`La Constitución tiene 27 enmiendas en total: las primeras 10 son la Carta de Derechos (1791) y las otras 17 se añadieron después (la más reciente en 1992). "Diez" es solo la Carta de Derechos, no el total.` },

{ id:8, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What did the Declaration of Independence do?`,
  correct:`announced our independence (from Great Britain)`,
  distractors:[`created the three branches of government`,`ended slavery in the United States`,`established the U.S. Supreme Court`],
  es:`La Declaración de Independencia (1776) anunció que las 13 colonias se separaban de Gran Bretaña y eran libres. No organiza el gobierno (eso lo hace la Constitución, 11 años después) ni menciona la esclavitud como tema legal.` },

{ id:9, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What are two rights in the Declaration of Independence?`,
  correct:`life and liberty`,
  distractors:[`speech and religion`,`voting and jury duty`,`property and taxation`],
  es:`La Declaración de Independencia dice que todos tienen derecho a "life, liberty, and the pursuit of happiness" (vida, libertad y la búsqueda de la felicidad). "Speech" (expresión) y "religion" son derechos de la Primera Enmienda, en un documento distinto.` },

{ id:10, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What is freedom of religion?`,
  correct:`You can practice any religion, or not practice a religion at all.`,
  distractors:[`The government chooses one official religion for everyone.`,`Only Christian religions are allowed publicly.`,`You must register your religion with the government.`],
  es:`La libertad de religión significa que cada persona puede practicar la religión que quiera, o ninguna, sin que el gobierno lo obligue o lo prohíba. Estados Unidos no tiene una religión oficial de estado.` },

{ id:11, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What is the economic system in the United States?`,
  correct:`capitalist economy (market economy)`,
  distractors:[`communist economy`,`government-controlled economy`,`barter economy`],
  es:`Estados Unidos tiene una economía capitalista (de mercado): las empresas privadas y la oferta y demanda deciden precios y producción, no el gobierno de forma centralizada como en un sistema comunista.` },

{ id:12, section:"gov", subsection:"Principios de la democracia estadounidense", dynamic:null,
  q:`What is the "rule of law"?`,
  correct:`Everyone must follow the law (no one is above the law)`,
  distractors:[`Only citizens must follow the law`,`The President can change any law alone`,`Laws only apply to elected officials`],
  es:`El "Estado de derecho" (rule of law) significa que TODOS —incluyendo líderes y el propio gobierno— deben obedecer la ley por igual; nadie está por encima de ella. Esto evita que una sola persona (ni siquiera el Presidente) tenga poder absoluto.` },

// ---------------------------------------------------------------------
// AMERICAN GOVERNMENT — B. System of Government
// ---------------------------------------------------------------------
{ id:13, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Name one branch or part of the government.`,
  correct:`Congress (legislative)`,
  distractors:[`the military`,`the police`,`the states`],
  es:`Las tres ramas del gobierno federal son: Congress/legislative (hace las leyes), President/executive (las aplica) y the courts/judicial (las interpreta). El ejército y la policía no son "ramas" del gobierno federal en este sentido.` },

{ id:14, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`What stops one branch of government from becoming too powerful?`,
  correct:`checks and balances (separation of powers)`,
  distractors:[`the President's veto power alone`,`the Bill of Rights alone`,`state governors`],
  es:`El sistema de "checks and balances" (pesos y contrapesos) permite que cada rama vigile y limite a las otras: por ejemplo, el Congreso hace leyes, pero el Presidente puede vetarlas y la Corte puede declararlas inconstitucionales. Ninguna rama actúa sola.` },

{ id:15, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Who is in charge of the executive branch?`,
  correct:`the President`,
  distractors:[`the Speaker of the House`,`the Chief Justice`,`the Senate Majority Leader`],
  es:`El Presidente encabeza la rama ejecutiva, que se encarga de aplicar y hacer cumplir las leyes. El Speaker of the House lidera la Cámara (rama legislativa) y el Chief Justice lidera la Corte Suprema (rama judicial).` },

{ id:16, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Who makes federal laws?`,
  correct:`Congress`,
  distractors:[`the President alone`,`the Supreme Court`,`state legislatures`],
  es:`El Congreso (formado por el Senado y la Cámara de Representantes) es quien redacta y aprueba las leyes federales. El Presidente puede firmarlas o vetarlas, pero no las "hace" por sí solo; y la Corte Suprema interpreta las leyes, no las crea.` },

{ id:17, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`What are the two parts of the U.S. Congress?`,
  correct:`the Senate and the House of Representatives`,
  distractors:[`the House and the Cabinet`,`the Senate and the Supreme Court`,`the House and the Electoral College`],
  es:`El Congreso es "bicameral": tiene dos cámaras, el Senado (100 miembros, 2 por estado) y la Cámara de Representantes (435 miembros, según población). El Gabinete y la Corte Suprema pertenecen a otras ramas del gobierno.` },

{ id:18, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`How many U.S. Senators are there?`,
  correct:`one hundred (100)`,
  distractors:[`fifty (50)`,`four hundred thirty-five (435)`,`ninety-nine (99)`],
  es:`Hay 100 senadores: 2 por cada uno de los 50 estados, sin importar su población. 435 es el número de miembros de la Cámara de Representantes, no del Senado.` },

{ id:19, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`We elect a U.S. Senator for how many years?`,
  correct:`six (6) years`,
  distractors:[`two (2) years`,`four (4) years`,`eight (8) years`],
  es:`El período de un senador dura 6 años. Esto es distinto al de un representante (2 años) y al del Presidente (4 años); por eso el Senado se renueva solo parcialmente en cada elección.` },

{ id:20, section:"gov", subsection:"Sistema de gobierno", dynamic:`senator`,
  q:`Who is one of your state's U.S. Senators now?`,
  correct:null, distractors:null,
  es:`Cada estado tiene exactamente 2 senadores en el Senado de EE. UU., y esta respuesta depende del estado donde vives (por eso puedes elegir tu estado en esta app). Washington, D.C. y Puerto Rico NO tienen senadores con voto en el Senado.` },

{ id:21, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`The House of Representatives has how many voting members?`,
  correct:`four hundred thirty-five (435)`,
  distractors:[`one hundred (100)`,`fifty (50)`,`five hundred thirty-five (535)`],
  es:`La Cámara de Representantes tiene 435 miembros con voto, repartidos entre los estados según su población (a diferencia del Senado, donde cada estado tiene el mismo número: 2).` },

{ id:22, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`We elect a U.S. Representative for how many years?`,
  correct:`two (2) years`,
  distractors:[`four (4) years`,`six (6) years`,`ten (10) years`],
  es:`Los representantes se eligen cada 2 años, el término más corto entre los cargos federales electos — por eso TODA la Cámara se renueva en cada elección, a diferencia del Senado.` },

{ id:23, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Name your U.S. Representative.`,
  correct:`(depende de tu distrito electoral, no solo de tu estado)`,
  distractors:[`It is always the same as your Governor`,`It is always one of your two U.S. Senators`,`Every state has only one Representative`],
  es:`A diferencia del Gobernador o los Senadores (que son los mismos para todo el estado), tu Representante depende del distrito congresional específico donde vives, dentro de tu estado. Búscalo con tu dirección completa en house.gov/representatives/find-your-representative. Si vives en D.C. o un territorio, tienes un "Delegado" o "Comisionado Residente" sin voto pleno en vez de un Representante.` },

{ id:24, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Who does a U.S. Senator represent?`,
  correct:`all people of the state`,
  distractors:[`only the people who voted for them`,`only one congressional district`,`only their political party`],
  es:`Un senador representa a TODO su estado, no solo a un distrito ni solo a quienes votaron por él. Por eso cada estado, sin importar su tamaño, tiene exactamente 2 senadores.` },

{ id:25, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Why do some states have more Representatives than other states?`,
  correct:`because of the state's population (more people)`,
  distractors:[`because of the state's land area (size)`,`because of how long the state has been in the Union`,`because of the state's economy`],
  es:`El número de representantes de cada estado se basa en su población (cuántas personas viven ahí), medida por el censo cada 10 años — no en el tamaño del territorio ni en cuándo se unió a la Unión. Por eso California tiene muchos más representantes que Wyoming.` },

{ id:26, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`We elect a President for how many years?`,
  correct:`four (4) years`,
  distractors:[`six (6) years`,`two (2) years`,`eight (8) years`],
  es:`El período presidencial dura 4 años, y una persona puede ser elegida como máximo dos veces (8 años en total), según la 22ª Enmienda.` },

{ id:27, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`In what month do we vote for President?`,
  correct:`November`,
  distractors:[`January`,`October`,`December`],
  es:`Las elecciones presidenciales son en noviembre (el martes después del primer lunes), pero el nuevo presidente no toma posesión hasta enero — el día de la "Inauguration" es el 20 de enero.` },

{ id:28, section:"gov", subsection:"Sistema de gobierno", dynamic:`president`,
  q:`What is the name of the President of the United States now?`,
  correct:null, distractors:null,
  es:`Esta respuesta cambia con cada elección presidencial; siempre debes saber quién es el presidente ACTUAL al momento de tu entrevista, ya que USCIS actualiza esto constantemente.` },

{ id:29, section:"gov", subsection:"Sistema de gobierno", dynamic:`vp`,
  q:`What is the name of the Vice President of the United States now?`,
  correct:null, distractors:null,
  es:`Igual que con el presidente, esta respuesta cambia con cada elección — asegúrate de saber quién es el Vicepresidente actual antes de tu entrevista.` },

{ id:30, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`If the President can no longer serve, who becomes President?`,
  correct:`the Vice President`,
  distractors:[`the Speaker of the House`,`the Chief Justice`,`the Senate Majority Leader`],
  es:`El Vicepresidente es el primero en la línea de sucesión: si el Presidente muere, renuncia o no puede continuar, el Vicepresidente asume el cargo de inmediato.` },

{ id:31, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`If both the President and the Vice President can no longer serve, who becomes President?`,
  correct:`the Speaker of the House`,
  distractors:[`the Chief Justice`,`the Senate Majority Leader`,`the Secretary of State`],
  es:`Si tanto el Presidente como el Vicepresidente no pueden continuar, el siguiente en la línea de sucesión es el Speaker of the House (Presidente de la Cámara de Representantes), y después el presidente pro tempore del Senado.` },

{ id:32, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Who is the Commander in Chief of the military?`,
  correct:`the President`,
  distractors:[`the Secretary of Defense`,`the Speaker of the House`,`the Chief Justice`],
  es:`El Presidente es el Comandante en Jefe de todas las fuerzas armadas de EE. UU. El Secretario de Defensa dirige el Departamento de Defensa, pero responde ante el Presidente.` },

{ id:33, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Who signs bills to become laws?`,
  correct:`the President`,
  distractors:[`the Speaker of the House`,`the Chief Justice`,`the Vice President`],
  es:`Después de que el Congreso aprueba un proyecto de ley (bill), este pasa al Presidente, quien puede firmarlo (se convierte en ley) o vetarlo.` },

{ id:34, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Who vetoes bills?`,
  correct:`the President`,
  distractors:[`the Supreme Court`,`the Senate`,`the Vice President`],
  es:`El "veto" es el poder del Presidente de rechazar un proyecto de ley aprobado por el Congreso. El Congreso puede "anular" ese veto (override) si dos tercios de ambas cámaras votan a favor de la ley de todas formas.` },

{ id:35, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`What does the President's Cabinet do?`,
  correct:`advises the President`,
  distractors:[`writes federal laws`,`interprets the Constitution`,`elects the Vice President`],
  es:`El Gabinete (Cabinet) está formado por los principales asesores del Presidente —los secretarios de cada departamento (Estado, Defensa, etc.)— y su función es aconsejarlo en sus áreas de especialidad.` },

{ id:36, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`What are two Cabinet-level positions?`,
  correct:`Secretary of State and Secretary of the Treasury`,
  distractors:[`Chief Justice and Speaker of the House`,`Senate Majority Leader and House Minority Leader`,`Governor and Lieutenant Governor`],
  es:`Ejemplos de puestos del Gabinete: Secretary of State, Secretary of the Treasury, Secretary of Defense, Attorney General, entre otros. El Chief Justice y el Speaker of the House pertenecen a otras ramas del gobierno, no al Gabinete del Presidente.` },

{ id:37, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`What does the judicial branch do?`,
  correct:`reviews and explains laws; resolves disputes; decides if a law goes against the Constitution`,
  distractors:[`writes new federal laws`,`enforces laws with police power`,`signs treaties with other countries`],
  es:`La rama judicial (encabezada por los tribunales, con la Corte Suprema en la cima) interpreta las leyes, resuelve disputas legales y decide si una ley viola la Constitución. No crea leyes (eso es el Congreso) ni las hace cumplir directamente (eso es el ejecutivo).` },

{ id:38, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`What is the highest court in the United States?`,
  correct:`the Supreme Court`,
  distractors:[`the Court of Appeals`,`the District Court`,`the Federal Circuit Court`],
  es:`La Corte Suprema (Supreme Court) es el tribunal más alto del país; sus decisiones son finales y no se pueden apelar ante ningún otro tribunal.` },

{ id:39, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`How many justices are on the Supreme Court?`,
  correct:`nine (9)`,
  distractors:[`seven (7)`,`eleven (11)`,`twelve (12)`],
  es:`La Corte Suprema tiene 9 jueces (justices): 1 Chief Justice (presidente de la corte) y 8 Associate Justices.` },

{ id:40, section:"gov", subsection:"Sistema de gobierno", dynamic:`chiefJustice`,
  q:`Who is the Chief Justice of the United States now?`,
  correct:null, distractors:null,
  es:`Los jueces de la Corte Suprema tienen el cargo de por vida, así que este nombre cambia con menos frecuencia que el del Presidente, pero aun así conviene confirmarlo antes de tu entrevista.` },

{ id:41, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Under our Constitution, some powers belong to the federal government. What is one power of the federal government?`,
  correct:`to print money`,
  distractors:[`to issue driver's licenses`,`to provide public schooling`,`to create local police departments`],
  es:`Poderes exclusivos del gobierno federal incluyen: imprimir dinero, declarar la guerra, crear un ejército y firmar tratados internacionales. Cosas como licencias de conducir o escuelas públicas son responsabilidad de los ESTADOS, no del gobierno federal.` },

{ id:42, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`Under our Constitution, some powers belong to the states. What is one power of the states?`,
  correct:`provide schooling and education`,
  distractors:[`print money`,`declare war`,`make treaties with other countries`],
  es:`Los estados manejan cosas como la educación pública, la policía local, los bomberos y las licencias de conducir. Imprimir dinero, declarar guerra y firmar tratados son poderes exclusivamente del gobierno FEDERAL.` },

{ id:43, section:"gov", subsection:"Sistema de gobierno", dynamic:`governor`,
  q:`Who is the Governor of your state now?`,
  correct:null, distractors:null,
  es:`El Gobernador es el jefe del poder ejecutivo de tu estado (equivalente estatal del Presidente), y esta respuesta depende de dónde vives. Washington, D.C. no tiene Gobernador porque no es un estado; su líder es el Alcalde (Mayor).` },

{ id:44, section:"gov", subsection:"Sistema de gobierno", dynamic:`capital`,
  q:`What is the capital of your state?`,
  correct:null, distractors:null,
  es:`Ojo: la capital de tu estado casi nunca es la ciudad más grande o más conocida (por ejemplo, la capital de California es Sacramento, no Los Ángeles). Si resides en Washington, D.C., la respuesta correcta es que D.C. no es un estado y por eso no tiene una "capital estatal" propia — D.C. misma ES la capital del país.` },

{ id:45, section:"gov", subsection:"Sistema de gobierno", dynamic:null,
  q:`What are the two major political parties in the United States?`,
  correct:`Democratic and Republican`,
  distractors:[`Liberal and Conservative`,`Federalist and Whig`,`Labor and Green`],
  es:`Los dos partidos mayoritarios actuales son el Demócrata (Democratic) y el Republicano (Republican). "Liberal" y "conservador" son ideologías, no nombres oficiales de partidos; y el Federalista y el Whig fueron partidos históricos que ya no existen.` },

{ id:46, section:"gov", subsection:"Sistema de gobierno", dynamic:`presidentParty`,
  q:`What is the political party of the President now?`,
  correct:null, distractors:null,
  es:`Esta respuesta depende de quién sea el Presidente actualmente en funciones, y cambia con cada elección — debes confirmarla antes del examen.` },

{ id:47, section:"gov", subsection:"Sistema de gobierno", dynamic:`speaker`,
  q:`What is the name of the Speaker of the House of Representatives now?`,
  correct:null, distractors:null,
  es:`El Speaker of the House es elegido por los propios miembros de la Cámara de Representantes y puede cambiar aunque no haya elecciones presidenciales (por ejemplo, si los representantes votan por un nuevo líder). Confirma este nombre antes de tu entrevista.` },

// ---------------------------------------------------------------------
// AMERICAN GOVERNMENT — C. Rights and Responsibilities
// ---------------------------------------------------------------------
{ id:48, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`There are four amendments to the Constitution about who can vote. Describe one of them.`,
  correct:`Citizens eighteen (18) and older can vote.`,
  distractors:[`Only property owners can vote.`,`Only people who pass a literacy test can vote.`,`Only men can vote.`],
  es:`Cuatro enmiendas ampliaron el derecho al voto con el tiempo: no se puede negar el voto por raza (15ª), a las mujeres (19ª), sin pagar un impuesto de votación/poll tax (24ª), o a ciudadanos de 18 años o más (26ª). Las otras opciones describen restricciones históricas que estas enmiendas eliminaron.` },

{ id:49, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`What is one responsibility that is only for United States citizens?`,
  correct:`serve on a jury`,
  distractors:[`pay taxes`,`obey the law`,`attend public school`],
  es:`Servir en un jurado (jury duty) y votar en elecciones federales son responsabilidades/derechos EXCLUSIVOS de ciudadanos. Pagar impuestos y obedecer la ley aplican a TODOS los residentes, sean o no ciudadanos.` },

{ id:50, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`Name one right only for United States citizens.`,
  correct:`vote in a federal election`,
  distractors:[`freedom of speech`,`freedom of religion`,`the right to a fair trial`],
  es:`Votar en elecciones federales y postularse a un cargo federal son derechos SOLO de ciudadanos. Libertad de expresión, religión y juicio justo son derechos de TODAS las personas en EE. UU., sean ciudadanas o no.` },

{ id:51, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`What are two rights of everyone living in the United States?`,
  correct:`freedom of expression and freedom of speech`,
  distractors:[`the right to vote and the right to run for office`,`the right to serve on a jury and the right to a U.S. passport`,`the right to hold federal office and receive a security clearance`],
  es:`Derechos como libertad de expresión, religión, reunión y petición al gobierno son para TODAS las personas que viven en EE. UU., no solo ciudadanos. En cambio, votar, servir en un jurado y tener pasaporte estadounidense son exclusivos de ciudadanos.` },

{ id:52, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`What do we show loyalty to when we say the Pledge of Allegiance?`,
  correct:`the United States and the flag`,
  distractors:[`the President personally`,`the Constitution only`,`the Supreme Court`],
  es:`El Juramento a la Bandera (Pledge of Allegiance) expresa lealtad al país y a su bandera como símbolo, no a un presidente o funcionario en particular.` },

{ id:53, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`What is one promise you make when you become a United States citizen?`,
  correct:`to give up loyalty to other countries`,
  distractors:[`to renounce your native culture`,`to never leave the United States again`,`to change your religion`],
  es:`Al naturalizarte prometes (en el Juramento de Lealtad/Oath of Allegiance): renunciar a lealtad a otros países, defender la Constitución, obedecer las leyes de EE. UU. y servir a la nación si es necesario. Esto NO significa renunciar a tu cultura, idioma o religión — esas cosas se pueden mantener libremente.` },

{ id:54, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`How old do citizens have to be to vote for President?`,
  correct:`eighteen (18) and older`,
  distractors:[`sixteen (16) and older`,`twenty-one (21) and older`,`twenty-five (25) and older`],
  es:`Desde la 26ª Enmienda (1971), la edad mínima para votar en EE. UU. es 18 años, sin importar si es para presidente, senador u otro cargo.` },

{ id:55, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`What are two ways that Americans can participate in their democracy?`,
  correct:`vote and join a political party`,
  distractors:[`serve as a federal judge and lead the military`,`write federal laws and veto bills`,`only pay taxes and obey traffic laws`],
  es:`Formas comunes de participar: votar, unirse a un partido político, ayudar en una campaña, contactar a tus representantes, o postularte a un cargo. Ser juez federal o liderar el ejército no son formas de "participación ciudadana" común — son cargos designados.` },

{ id:56, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`When is the last day you can send in federal income tax forms?`,
  correct:`April 15`,
  distractors:[`January 1`,`July 4`,`December 31`],
  es:`La fecha límite habitual para presentar la declaración de impuestos federales es el 15 de abril de cada año (a veces se mueve unos días si cae en fin de semana o feriado).` },

{ id:57, section:"gov", subsection:"Derechos y responsabilidades", dynamic:null,
  q:`When must all men register for the Selective Service?`,
  correct:`between eighteen (18) and twenty-six (26) years old`,
  distractors:[`between sixteen (16) and eighteen (18) years old`,`between thirty (30) and forty (40) years old`,`this is optional for everyone`],
  es:`Todos los hombres que viven en EE. UU. (ciudadanos e inmigrantes) deben registrarse en el "Selective Service" entre los 18 y los 26 años. No es un reclutamiento militar activo, pero el registro es obligatorio por ley.` },

// ---------------------------------------------------------------------
// AMERICAN HISTORY — A. Colonial Period and Independence
// ---------------------------------------------------------------------
{ id:58, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`What is one reason colonists came to America?`,
  correct:`freedom (religious or political liberty)`,
  distractors:[`to join the Continental Congress`,`to escape the Civil War`,`to build the transcontinental railroad`],
  es:`Muchos colonos vinieron buscando libertad religiosa o política, o mejores oportunidades económicas. El Congreso Continental, la Guerra Civil y el ferrocarril transcontinental ocurrieron DESPUÉS de que ya existían las colonias — no son razones para haber venido.` },

{ id:59, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`Who lived in America before the Europeans arrived?`,
  correct:`American Indians (Native Americans)`,
  distractors:[`the Pilgrims`,`the Spanish conquistadors`,`the Founding Fathers`],
  es:`Los pueblos indígenas americanos (American Indians / Native Americans) ya vivían en América mucho antes de que llegaran los europeos, incluyendo los peregrinos (Pilgrims), quienes fueron colonos europeos posteriores.` },

{ id:60, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`What group of people was taken to America and sold as slaves?`,
  correct:`Africans (people from Africa)`,
  distractors:[`American Indians only`,`Irish immigrants`,`Chinese laborers`],
  es:`Millones de personas de África fueron secuestradas y traídas a América por la fuerza para ser vendidas como esclavas, un sistema que duró hasta la Guerra Civil y la Proclamación de Emancipación.` },

{ id:61, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`Why did the colonists fight the British?`,
  correct:`because of high taxes (taxation without representation)`,
  distractors:[`because Britain refused to trade with them`,`because Britain banned immigration to the colonies`,`because of a religious disagreement with the King`],
  es:`Un motivo central fue "taxation without representation": Gran Bretaña les cobraba altos impuestos, pero los colonos no tenían representantes en el Parlamento británico para opinar. También pesaron el ejército británico alojándose en sus casas y la falta de autogobierno.` },

{ id:62, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`Who wrote the Declaration of Independence?`,
  correct:`(Thomas) Jefferson`,
  distractors:[`George Washington`,`Benjamin Franklin`,`James Madison`],
  es:`Thomas Jefferson fue el autor principal de la Declaración de Independencia, aunque Franklin y otros ayudaron a revisarla. Washington era el líder militar; Madison es más conocido por la Constitución, escrita 11 años después.` },

{ id:63, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`When was the Declaration of Independence adopted?`,
  correct:`July 4, 1776`,
  distractors:[`September 17, 1787`,`July 4, 1789`,`December 25, 1776`],
  es:`El Congreso Continental adoptó la Declaración de Independencia el 4 de julio de 1776 — por eso ese día se celebra "Independence Day". El 17 de septiembre de 1787 es cuando se firmó la CONSTITUCIÓN, un documento distinto y posterior.` },

{ id:64, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`There were 13 original states. Name three.`,
  correct:`New York, Virginia, and Massachusetts`,
  distractors:[`Texas, California, and Florida`,`Ohio, Illinois, and Michigan`,`Alaska, Hawaii, and Nevada`],
  es:`Los 13 estados originales (las 13 colonias que se independizaron) fueron: New Hampshire, Massachusetts, Rhode Island, Connecticut, New York, New Jersey, Pennsylvania, Delaware, Maryland, Virginia, North Carolina, South Carolina y Georgia. Estados como Texas, California, Ohio o Alaska se unieron a la Unión mucho después.` },

{ id:65, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`What happened at the Constitutional Convention?`,
  correct:`The Constitution was written.`,
  distractors:[`The Declaration of Independence was signed.`,`The Civil War ended.`,`The Bill of Rights was removed.`],
  es:`En la Convención Constitucional (Filadelfia, 1787) los "Padres Fundadores" redactaron la Constitución que reemplazó a los débiles Artículos de la Confederación. La Declaración de Independencia se firmó 11 años antes, en un evento distinto.` },

{ id:66, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`When was the Constitution written?`,
  correct:`1787`,
  distractors:[`1776`,`1791`,`1865`],
  es:`La Constitución se escribió en 1787, en Filadelfia. 1776 es el año de la Declaración de Independencia (documento distinto), y 1791 es cuando se ratificó la Carta de Derechos (las primeras 10 enmiendas de la Constitución).` },

{ id:67, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.`,
  correct:`(James) Madison`,
  distractors:[`Thomas Jefferson`,`George Washington`,`Patrick Henry`],
  es:`Los "Federalist Papers" fueron escritos por James Madison, Alexander Hamilton y John Jay (bajo el seudónimo "Publius") para convencer a los estados de ratificar la Constitución. Jefferson estaba en Francia como embajador cuando se escribieron y no participó.` },

{ id:68, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`What is one thing Benjamin Franklin is famous for?`,
  correct:`U.S. diplomat / first Postmaster General`,
  distractors:[`first President of the United States`,`author of the Declaration of Independence alone`,`Commander of the Continental Army`],
  es:`Benjamin Franklin fue diplomático estadounidense, el miembro de mayor edad en la Convención Constitucional, primer Director General de Correos (Postmaster General) y fundador de las primeras bibliotecas públicas gratuitas. NO fue presidente ni el único autor de la Declaración (eso fue principalmente Jefferson).` },

{ id:69, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`Who is the "Father of Our Country"?`,
  correct:`(George) Washington`,
  distractors:[`Thomas Jefferson`,`Benjamin Franklin`,`John Adams`],
  es:`George Washington es conocido como el "Padre de nuestro país" por liderar el Ejército Continental durante la Revolución y ser el primer Presidente de EE. UU.` },

{ id:70, section:"history", subsection:"Época colonial e independencia", dynamic:null,
  q:`Who was the first President?`,
  correct:`(George) Washington`,
  distractors:[`John Adams`,`Thomas Jefferson`,`Abraham Lincoln`],
  es:`George Washington fue el primer Presidente de EE. UU. (1789–1797). John Adams fue el SEGUNDO presidente, no el primero.` },

// ---------------------------------------------------------------------
// AMERICAN HISTORY — B. 1800s
// ---------------------------------------------------------------------
{ id:71, section:"history", subsection:"El siglo XIX (1800s)", dynamic:null,
  q:`What territory did the United States buy from France in 1803?`,
  correct:`the Louisiana Territory (Louisiana)`,
  distractors:[`the Florida Territory`,`the Oregon Territory`,`Alaska`],
  es:`En 1803, EE. UU. le compró a Francia el Territorio de Luisiana, duplicando el tamaño del país. Florida se compró a España más tarde (1819), y Alaska se compró a Rusia mucho después (1867).` },

{ id:72, section:"history", subsection:"El siglo XIX (1800s)", dynamic:null,
  q:`Name one war fought by the United States in the 1800s.`,
  correct:`the Civil War`,
  distractors:[`World War I`,`the Vietnam War`,`the Persian Gulf War`],
  es:`Guerras del siglo XIX incluyen: la Guerra de 1812, la Guerra México-Americana, la Guerra Civil y la Guerra Hispano-Americana. La Primera Guerra Mundial, Vietnam y el Golfo Pérsico ocurrieron en el siglo XX, no en el XIX.` },

{ id:73, section:"history", subsection:"El siglo XIX (1800s)", dynamic:null,
  q:`Name the U.S. war between the North and the South.`,
  correct:`the Civil War`,
  distractors:[`the Revolutionary War`,`World War I`,`the War of 1812`],
  es:`La Guerra Civil (Civil War, 1861–1865) enfrentó a los estados del Norte contra los del Sur (la Confederación), principalmente por la esclavitud y los derechos de los estados. La Guerra Revolucionaria fue contra Gran Bretaña, casi 100 años antes.` },

{ id:74, section:"history", subsection:"El siglo XIX (1800s)", dynamic:null,
  q:`Name one problem that led to the Civil War.`,
  correct:`slavery`,
  distractors:[`taxation without representation`,`immigration policy`,`a dispute with Mexico`,],
  es:`La esclavitud fue la causa central de la Guerra Civil, junto con desacuerdos económicos y sobre los "derechos de los estados" (states' rights) para decidir sobre ella. "Taxation without representation" fue la causa de la Revolución, casi un siglo antes.` },

{ id:75, section:"history", subsection:"El siglo XIX (1800s)", dynamic:null,
  q:`What was one important thing that Abraham Lincoln did?`,
  correct:`freed the slaves (Emancipation Proclamation)`,
  distractors:[`wrote the Declaration of Independence`,`led the Continental Army`,`purchased the Louisiana Territory`],
  es:`Abraham Lincoln, presidente durante la Guerra Civil, emitió la Proclamación de Emancipación (liberando a los esclavos) y preservó la unión del país. Escribir la Declaración fue Jefferson, casi 90 años antes; Lincoln ni siquiera había nacido en esa época.` },

{ id:76, section:"history", subsection:"El siglo XIX (1800s)", dynamic:null,
  q:`What did the Emancipation Proclamation do?`,
  correct:`freed the slaves (in the Confederacy)`,
  distractors:[`ended the Civil War immediately`,`gave women the right to vote`,`created the Bill of Rights`],
  es:`La Proclamación de Emancipación (1863), firmada por Lincoln, liberó a los esclavos en los estados confederados en rebelión. No terminó la guerra por sí sola (eso pasó en 1865) ni tiene relación con el voto femenino (19ª Enmienda, 1920).` },

{ id:77, section:"history", subsection:"El siglo XIX (1800s)", dynamic:null,
  q:`What did Susan B. Anthony do?`,
  correct:`fought for women's rights`,
  distractors:[`led the Union Army`,`wrote the Constitution`,`freed the slaves as President`],
  es:`Susan B. Anthony fue una activista clave en la lucha por los derechos de las mujeres, incluyendo el derecho al voto (aunque murió antes de que se aprobara la 19ª Enmienda en 1920).` },

// ---------------------------------------------------------------------
// AMERICAN HISTORY — C. Recent American History and Other Important
// Historical Information
// ---------------------------------------------------------------------
{ id:78, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`Name one war fought by the United States in the 1900s.`,
  correct:`World War II`,
  distractors:[`the Civil War`,`the Revolutionary War`,`the War of 1812`],
  es:`Guerras del siglo XX incluyen: la Primera y Segunda Guerra Mundial, la Guerra de Corea, la Guerra de Vietnam y la Guerra del Golfo Pérsico. La Guerra Civil, la Revolucionaria y la de 1812 fueron en los siglos XVIII y XIX.` },

{ id:79, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`Who was President during World War I?`,
  correct:`(Woodrow) Wilson`,
  distractors:[`Franklin Roosevelt`,`Theodore Roosevelt`,`Herbert Hoover`],
  es:`Woodrow Wilson fue presidente durante la Primera Guerra Mundial (1914–1918, EE. UU. entró en 1917). Franklin Roosevelt fue presidente durante la SEGUNDA Guerra Mundial, una generación después.` },

{ id:80, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`Who was President during the Great Depression and World War II?`,
  correct:`(Franklin) Roosevelt`,
  distractors:[`Woodrow Wilson`,`Harry Truman`,`Herbert Hoover`],
  es:`Franklin D. Roosevelt fue presidente durante la Gran Depresión y la mayor parte de la Segunda Guerra Mundial (1933–1945), el período más largo de cualquier presidente en la historia de EE. UU.` },

{ id:81, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`Who did the United States fight in World War II?`,
  correct:`Japan, Germany, and Italy`,
  distractors:[`Great Britain and France`,`the Soviet Union and China`,`Mexico and Spain`],
  es:`En la Segunda Guerra Mundial, EE. UU. luchó contra las "Potencias del Eje": Japón, Alemania e Italia. Gran Bretaña, Francia, la Unión Soviética y China fueron ALIADOS de EE. UU. en esa guerra, no enemigos.` },

{ id:82, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`Before he was President, Eisenhower was a general. What war was he in?`,
  correct:`World War II`,
  distractors:[`World War I`,`the Korean War`,`the Vietnam War`],
  es:`Dwight D. Eisenhower fue el general que comandó las fuerzas aliadas en Europa durante la Segunda Guerra Mundial, antes de convertirse en presidente (1953–1961).` },

{ id:83, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`During the Cold War, what was the main concern of the United States?`,
  correct:`Communism`,
  distractors:[`Terrorism`,`Nuclear power plants`,`Immigration`],
  es:`Durante la Guerra Fría (aprox. 1947–1991), la principal preocupación de EE. UU. fue la expansión del comunismo, especialmente por parte de la Unión Soviética. El terrorismo se volvió la preocupación central más tarde, sobre todo después del 11 de septiembre de 2001.` },

{ id:84, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`What movement tried to end racial discrimination?`,
  correct:`civil rights (movement)`,
  distractors:[`the Cold War`,`the Progressive Era`,`the Prohibition movement`],
  es:`El Movimiento de Derechos Civiles (Civil Rights Movement), especialmente activo en los años 1950 y 1960, luchó para acabar con la discriminación racial y lograr igualdad legal para todos los estadounidenses.` },

{ id:85, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`What did Martin Luther King, Jr. do?`,
  correct:`fought for civil rights (equality for all Americans)`,
  distractors:[`led the Union Army`,`wrote the Emancipation Proclamation`,`served as U.S. President`],
  es:`Martin Luther King, Jr. fue el líder más reconocido del Movimiento de Derechos Civiles, luchando de forma pacífica por la igualdad de todos los estadounidenses, sin importar su raza. Nunca fue presidente ni militar; su lucha fue casi 100 años después de la Guerra Civil y la Proclamación de Emancipación.` },

{ id:86, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`What major event happened on September 11, 2001, in the United States?`,
  correct:`Terrorists attacked the United States.`,
  distractors:[`The Cold War ended.`,`The Civil Rights Act was signed.`,`The Great Depression began.`],
  es:`El 11 de septiembre de 2001, terroristas atacaron Estados Unidos (incluyendo las Torres Gemelas en Nueva York y el Pentágono), un evento que cambió profundamente la política de seguridad e inmigración del país.` },

{ id:87, section:"history", subsection:"Historia reciente", dynamic:null,
  q:`Name one American Indian tribe in the United States.`,
  correct:`Cherokee`,
  distractors:[`Aztec`,`Maya`,`Inca`],
  es:`Ejemplos de tribus nativas americanas dentro de EE. UU. incluyen: Cherokee, Navajo, Sioux, Apache, Choctaw, Pueblo, Iroquois, entre muchas otras. Los aztecas, mayas e incas son civilizaciones históricas de México y Sudamérica, no de EE. UU.` },

// ---------------------------------------------------------------------
// INTEGRATED CIVICS — A. Geography
// ---------------------------------------------------------------------
{ id:88, section:"civics", subsection:"Geografía", dynamic:null,
  q:`Name one of the two longest rivers in the United States.`,
  correct:`the Mississippi River`,
  distractors:[`the Colorado River`,`the Hudson River`,`the Rio Grande`],
  es:`Los dos ríos más largos de EE. UU. son el Mississippi y el Missouri. El Colorado, el Hudson y el Río Grande son ríos importantes, pero no están entre los dos más largos del país.` },

{ id:89, section:"civics", subsection:"Geografía", dynamic:null,
  q:`What ocean is on the West Coast of the United States?`,
  correct:`the Pacific Ocean`,
  distractors:[`the Atlantic Ocean`,`the Gulf of Mexico`,`the Arctic Ocean`],
  es:`El Océano Pacífico bordea la costa OESTE de EE. UU. (California, Oregón, Washington). El Atlántico está en la costa este.` },

{ id:90, section:"civics", subsection:"Geografía", dynamic:null,
  q:`What ocean is on the East Coast of the United States?`,
  correct:`the Atlantic Ocean`,
  distractors:[`the Pacific Ocean`,`the Indian Ocean`,`the Arctic Ocean`],
  es:`El Océano Atlántico bordea la costa ESTE de EE. UU. (Nueva York, Florida, etc.). El Pacífico está en la costa oeste — son costas opuestas.` },

{ id:91, section:"civics", subsection:"Geografía", dynamic:null,
  q:`Name one U.S. territory.`,
  correct:`Puerto Rico`,
  distractors:[`Cuba`,`the Bahamas`,`Panama`],
  es:`Territorios de EE. UU. incluyen: Puerto Rico, Islas Vírgenes de EE. UU., Samoa Americana, Guam y las Islas Marianas del Norte. Cuba, las Bahamas y Panamá son países independientes, no territorios estadounidenses.` },

{ id:92, section:"civics", subsection:"Geografía", dynamic:null,
  q:`Name one state that borders Canada.`,
  correct:`Michigan`,
  distractors:[`Texas`,`Florida`,`Arizona`],
  es:`Estados que limitan con Canadá incluyen: Maine, New Hampshire, Vermont, New York, Michigan, Minnesota, Montana, Alaska, entre otros. Texas, Florida y Arizona NO limitan con Canadá (Texas y Arizona limitan con México; Florida no limita con ningún país extranjero).` },

{ id:93, section:"civics", subsection:"Geografía", dynamic:null,
  q:`Name one state that borders Mexico.`,
  correct:`Texas`,
  distractors:[`Florida`,`Michigan`,`New York`],
  es:`Solo cuatro estados limitan con México: California, Arizona, Nuevo México y Texas. Florida, Michigan y Nueva York no comparten frontera con México.` },

{ id:94, section:"civics", subsection:"Geografía", dynamic:null,
  q:`What is the capital of the United States?`,
  correct:`Washington, D.C.`,
  distractors:[`New York City`,`Philadelphia`,`Los Angeles`],
  es:`La capital del país es Washington, D.C. (District of Columbia) — no es un estado, y no debe confundirse con Nueva York o Los Ángeles, que son ciudades grandes pero no son la capital.` },

{ id:95, section:"civics", subsection:"Geografía", dynamic:null,
  q:`Where is the Statue of Liberty?`,
  correct:`New York Harbor (Liberty Island)`,
  distractors:[`Washington, D.C.`,`Boston Harbor`,`San Francisco Bay`],
  es:`La Estatua de la Libertad está en la Isla de la Libertad (Liberty Island), en el puerto de Nueva York — también se aceptan respuestas como "Nueva York", "cerca de Nueva York" o "Nueva Jersey". No está en Washington, D.C. ni en otras bahías del país.` },

// ---------------------------------------------------------------------
// INTEGRATED CIVICS — B. Symbols
// ---------------------------------------------------------------------
{ id:96, section:"civics", subsection:"Símbolos", dynamic:null,
  q:`Why does the flag have 13 stripes?`,
  correct:`because there were 13 original colonies`,
  distractors:[`because there are 13 branches of government`,`because 13 amendments were in the Bill of Rights`,`because the flag was designed in 1813`],
  es:`Las 13 franjas de la bandera representan a las 13 colonias originales que se independizaron de Gran Bretaña y formaron el país. No tiene relación con "13 ramas de gobierno" (solo hay 3) ni con la Carta de Derechos (que tiene 10 enmiendas, no 13).` },

{ id:97, section:"civics", subsection:"Símbolos", dynamic:null,
  q:`Why does the flag have 50 stars?`,
  correct:`because there is one star for each state`,
  distractors:[`because there were 50 Founding Fathers`,`because there are 50 amendments`,`because it represents 50 years of independence`],
  es:`Cada una de las 50 estrellas representa a uno de los 50 estados actuales de la Unión. La bandera ha cambiado de diseño varias veces a lo largo de la historia según se agregaban nuevos estados.` },

{ id:98, section:"civics", subsection:"Símbolos", dynamic:null,
  q:`What is the name of the national anthem?`,
  correct:`The Star-Spangled Banner`,
  distractors:[`America the Beautiful`,`God Bless America`,`My Country, 'Tis of Thee`],
  es:`El himno nacional oficial de EE. UU. es "The Star-Spangled Banner" ("La Bandera de Estrellas"), escrito por Francis Scott Key. "America the Beautiful" y "God Bless America" son canciones patrióticas populares, pero NO son el himno oficial.` },

// ---------------------------------------------------------------------
// INTEGRATED CIVICS — C. Holidays
// ---------------------------------------------------------------------
{ id:99, section:"civics", subsection:"Días festivos", dynamic:null,
  q:`When do we celebrate Independence Day?`,
  correct:`July 4`,
  distractors:[`July 14`,`June 4`,`September 4`],
  es:`El Día de la Independencia se celebra el 4 de julio, la fecha en que se adoptó la Declaración de Independencia en 1776.` },

{ id:100, section:"civics", subsection:"Días festivos", dynamic:null,
  q:`Name two national U.S. holidays.`,
  correct:`Thanksgiving and Independence Day`,
  distractors:[`Cinco de Mayo and Valentine's Day`,`Halloween and Groundhog Day`,`Boxing Day and St. Patrick's Day`],
  es:`Feriados federales de EE. UU. incluyen: Año Nuevo, Día de Martin Luther King Jr., Día de los Presidentes, Día de los Caídos (Memorial Day), Juneteenth, Día de la Independencia, Día del Trabajo, Día de la Raza (Columbus Day), Día de los Veteranos, Acción de Gracias y Navidad. Cinco de Mayo, Halloween y Día de San Valentín son celebrados popularmente, pero NO son feriados federales oficiales.` }
];

if (typeof module !== "undefined") module.exports = { QUESTIONS };
