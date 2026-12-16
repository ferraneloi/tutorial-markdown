export type ExerciseType =
  | 'write'
  | 'visual_to_markdown'
  | 'markdown_to_visual'
  | 'fix_errors'
  | 'complete'
  | 'challenge';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'challenge';

export interface MultipleChoiceOption {
  id: string;
  label_ca: string;
  label_es: string;
  isCorrect: boolean;
}

export interface Exercise {
  id: string;
  chapterId: string;
  number: number;
  type: ExerciseType;
  difficulty: Difficulty;
  title_ca: string;
  title_es: string;
  instruction_ca: string;
  instruction_es: string;
  /** Markdown shown as the "expected result" (for visual_to_markdown, challenge) */
  expectedMarkdown?: string;
  /** Markdown shown as the starting template (for fix_errors, complete) */
  starterMarkdown?: string;
  /** Multiple choice options (for markdown_to_visual) */
  options?: MultipleChoiceOption[];
  /** Correct multiple choice option id */
  correctOption?: string;
  /** Hints in Catalan */
  hints_ca: string[];
  /** Hints in Spanish */
  hints_es: string[];
  /** Full solution Markdown (Spanish) */
  solution: string;
  /** Full solution Markdown (Catalan) */
  solution_ca: string;
  /** Points for solving without hints */
  points: number;
  /** Concept tags */
  tags: string[];
}

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 1 — Primers passos / Primeros pasos
// ─────────────────────────────────────────────────────────────────────────────

const ch1: Exercise[] = [
  {
    id: 'ch1-ex1',
    chapterId: 'ch1',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'El teu primer títol',
    title_es: 'Tu primer título',
    instruction_ca: 'Crea un títol de nivell 1 que digui "La meva pàgina".',
    instruction_es: 'Crea un título de nivel 1 que diga "Mi página".',
    hints_ca: [
      'Els títols en Markdown s\'escriuen amb el símbol #.',
      'Un títol de nivell 1 utilitza exactament un #, seguit d\'un espai.',
    ],
    hints_es: [
      'Los títulos en Markdown se escriben con el símbolo #.',
      'Un título de nivel 1 usa exactamente un #, seguido de un espacio.',
    ],
    solution: '# Mi página',
    solution_ca: '# La meva pàgina',
    points: 100,
    tags: ['heading', 'h1'],
  },
  {
    id: 'ch1-ex2',
    chapterId: 'ch1',
    number: 2,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Nivells de títols',
    title_es: 'Niveles de títulos',
    instruction_ca: 'Crea tres títols: un de nivell 1 que digui "Curs de Markdown", un de nivell 2 que digui "Introducció" i un de nivell 3 que digui "Continguts".',
    instruction_es: 'Crea tres títulos: uno de nivel 1 que diga "Curso de Markdown", uno de nivel 2 que diga "Introducción" y uno de nivel 3 que diga "Contenidos".',
    hints_ca: [
      'El nivell 1 usa #, el nivell 2 usa ##, el nivell 3 usa ###.',
      'Cada # addicional redueix un nivell el títol.',
    ],
    hints_es: [
      'El nivel 1 usa #, el nivel 2 usa ##, el nivel 3 usa ###.',
      'Cada # adicional reduce un nivel el título.',
    ],
    solution: '# Curso de Markdown\n\n## Introducción\n\n### Contenidos',
    solution_ca: '# Curs de Markdown\n\n## Introducció\n\n### Continguts',
    points: 100,
    tags: ['heading', 'h1', 'h2', 'h3'],
  },
  {
    id: 'ch1-ex3',
    chapterId: 'ch1',
    number: 3,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'El teu primer document',
    title_es: 'Tu primer documento',
    instruction_ca: 'Crea un document amb un títol principal "Benvingut", un subtítol "Sobre mi" i un paràgraf de text que digui "Estic aprenent Markdown."',
    instruction_es: 'Crea un documento con un título principal "Bienvenido", un subtítulo "Sobre mí" y un párrafo de texto que diga "Estoy aprendiendo Markdown."',
    hints_ca: [
      'El text normal és simplement text sense cap símbol especial.',
      'Deixa una línia en blanc entre elements per separar-los correctament.',
    ],
    hints_es: [
      'El texto normal es simplemente texto sin ningún símbolo especial.',
      'Deja una línea en blanco entre elementos para separarlos correctamente.',
    ],
    solution: '# Bienvenido\n\n## Sobre mí\n\nEstoy aprendiendo Markdown.',
    solution_ca: '# Benvingut\n\n## Sobre mi\n\nEstic aprenent Markdown.',
    points: 100,
    tags: ['heading', 'paragraph'],
  },
  {
    id: 'ch1-ex4',
    chapterId: 'ch1',
    number: 4,
    type: 'visual_to_markdown',
    difficulty: 'medium',
    title_ca: 'Reprodueix la pantalla',
    title_es: 'Reproduce la pantalla',
    instruction_ca: 'Escriu el Markdown necessari per reproduir exactament el document que veus a la dreta.',
    instruction_es: 'Escribe el Markdown necesario para reproducir exactamente el documento que ves a la derecha.',
    expectedMarkdown: '# El Principito\n\n## Antoine de Saint-Exupéry\n\n### Un clásico de la literatura\n\nPublicado en 1943.',
    hints_ca: [
      'Observa quants nivells de títol hi ha.',
      'Recorda que # és H1, ## és H2, ### és H3.',
    ],
    hints_es: [
      'Observa cuántos niveles de título hay.',
      'Recuerda que # es H1, ## es H2, ### es H3.',
    ],
    solution: '# El Principito\n\n## Antoine de Saint-Exupéry\n\n### Un clásico de la literatura\n\nPublicado en 1943.',
    solution_ca: '# El Principito\n\n## Antoine de Saint-Exupéry\n\n### Un clásico de la literatura\n\nPublicado en 1943.',
    points: 100,
    tags: ['heading', 'paragraph', 'visual_to_markdown'],
  },
  {
    id: 'ch1-ex5',
    chapterId: 'ch1',
    number: 5,
    type: 'markdown_to_visual',
    difficulty: 'easy',
    title_ca: 'Quin resultat apareix?',
    title_es: '¿Qué resultado aparece?',
    instruction_ca: 'Observa el Markdown següent. Quin resultat produeix?',
    instruction_es: 'Observa el siguiente Markdown. ¿Qué resultado produce?',
    starterMarkdown: '## Hola\n\nBenvinguts.',
    options: [
      { id: 'a', label_ca: 'Un títol gran "Hola" i el text "Benvinguts."', label_es: 'Un título grande "Hola" y el texto "Benvinguts."', isCorrect: false },
      { id: 'b', label_ca: 'Un títol de segon nivell "Hola" i el text "Benvinguts."', label_es: 'Un título de segundo nivel "Hola" y el texto "Benvinguts."', isCorrect: true },
      { id: 'c', label_ca: 'El text "## Hola" seguit de "Benvinguts."', label_es: 'El texto "## Hola" seguido de "Benvinguts."', isCorrect: false },
      { id: 'd', label_ca: 'Un títol de tercer nivell "Hola"', label_es: 'Un título de tercer nivel "Hola"', isCorrect: false },
    ],
    correctOption: 'b',
    hints_ca: [
      '## correspon al segon nivell de títol (H2).',
    ],
    hints_es: [
      '## corresponde al segundo nivel de título (H2).',
    ],
    solution: '## Hola\n\nBenvinguts.',
    solution_ca: '## Hola\n\nBenvinguts.',
    points: 100,
    tags: ['heading', 'markdown_to_visual'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 2 — Èmfasi / Énfasis
// ─────────────────────────────────────────────────────────────────────────────

const ch2: Exercise[] = [
  {
    id: 'ch2-ex1',
    chapterId: 'ch2',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Paraula en negreta',
    title_es: 'Palabra en negrita',
    instruction_ca: 'Escriu la frase: "Markdown és molt útil." on la paraula "molt" estigui en negreta.',
    instruction_es: 'Escribe la frase: "Markdown es muy útil." donde la palabra "muy" esté en negrita.',
    hints_ca: [
      'La negreta s\'aplica envoltant el text amb dos asteriscos per cada costat.',
      'Exemple: **paraula**',
    ],
    hints_es: [
      'La negrita se aplica rodeando el texto con dos asteriscos por cada lado.',
      'Ejemplo: **palabra**',
    ],
    solution: 'Markdown es **muy** útil.',
    solution_ca: 'Markdown és **molt** útil.',
    points: 100,
    tags: ['bold', 'emphasis'],
  },
  {
    id: 'ch2-ex2',
    chapterId: 'ch2',
    number: 2,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Text en cursiva',
    title_es: 'Texto en cursiva',
    instruction_ca: 'Escriu la frase: "Interstellar és una pel·lícula fantàstica." on "Interstellar" estigui en cursiva.',
    instruction_es: 'Escribe la frase: "Interstellar es una película fantástica." donde "Interstellar" esté en cursiva.',
    hints_ca: [
      'La cursiva s\'aplica amb un sol asterisc per cada costat.',
      'Exemple: *paraula*',
    ],
    hints_es: [
      'La cursiva se aplica con un solo asterisco por cada lado.',
      'Ejemplo: *palabra*',
    ],
    solution: '*Interstellar* es una película fantástica.',
    solution_ca: '*Interstellar* és una pel·lícula fantàstica.',
    points: 100,
    tags: ['italic', 'emphasis'],
  },
  {
    id: 'ch2-ex3',
    chapterId: 'ch2',
    number: 3,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Negreta i cursiva combinades',
    title_es: 'Negrita y cursiva combinadas',
    instruction_ca: 'Escriu un paràgraf que contingui: una paraula en negreta, una en cursiva i una en negreta+cursiva (molt important).',
    instruction_es: 'Escribe un párrafo que contenga: una palabra en negrita, una en cursiva y una en negrita+cursiva (muy importante).',
    hints_ca: [
      'Per negreta+cursiva usa tres asteriscos: ***paraula***',
      'Pots combinar-los en un mateix paràgraf.',
    ],
    hints_es: [
      'Para negrita+cursiva usa tres asteriscos: ***palabra***',
      'Puedes combinarlos en un mismo párrafo.',
    ],
    solution: 'Esto es **importante**, esto es *cursiva* y esto es ***muy importante***.',
    solution_ca: 'Això és **important**, això és *cursiva* i això és ***molt important***.',
    points: 100,
    tags: ['bold', 'italic', 'emphasis'],
  },
  {
    id: 'ch2-ex4',
    chapterId: 'ch2',
    number: 4,
    type: 'visual_to_markdown',
    difficulty: 'medium',
    title_ca: 'Reprodueix la targeta',
    title_es: 'Reproduce la tarjeta',
    instruction_ca: 'Reprodueix exactament el document que veus, amb els formats de text correctes.',
    instruction_es: 'Reproduce exactamente el documento que ves, con los formatos de texto correctos.',
    expectedMarkdown: '# Mi película favorita\n\nMi película favorita es **Interstellar**.\n\n*Dirigida* por ***Christopher Nolan*** en 2014.',
    hints_ca: [
      'Observa quins textos estan en negreta, cursiva o tots dos.',
      '**text** = negreta, *text* = cursiva, ***text*** = tots dos.',
    ],
    hints_es: [
      'Observa qué textos están en negrita, cursiva o ambos.',
      '**texto** = negrita, *texto* = cursiva, ***texto*** = ambos.',
    ],
    solution: '# Mi película favorita\n\nMi película favorita es **Interstellar**.\n\n*Dirigida* por ***Christopher Nolan*** en 2014.',
    solution_ca: '# Mi película favorita\n\nMi película favorita es **Interstellar**.\n\n*Dirigida* por ***Christopher Nolan*** en 2014.',
    points: 100,
    tags: ['bold', 'italic', 'heading', 'visual_to_markdown'],
  },
  {
    id: 'ch2-ex5',
    chapterId: 'ch2',
    number: 5,
    type: 'fix_errors',
    difficulty: 'medium',
    title_ca: 'Corregeix els errors',
    title_es: 'Corrige los errores',
    instruction_ca: 'El Markdown següent té errors. Corrígelo perquè mostri el format correcte.',
    instruction_es: 'El siguiente Markdown tiene errores. Corrígelo para que muestre el formato correcto.',
    starterMarkdown: '# Bienvenido\n\n**Hola mundo*\n\nEsto es *muy importante**.',
    hints_ca: [
      'La negreta necessita ** a l\'inici i ** al final.',
      'La cursiva necessita * a l\'inici i * al final. Compte amb no barrejar-los.',
    ],
    hints_es: [
      'La negrita necesita ** al inicio y ** al final.',
      'La cursiva necesita * al inicio y * al final. Cuidado con no mezclarlos.',
    ],
    solution: '# Bienvenido\n\n**Hola mundo**\n\nEsto es ***muy importante***.',
    solution_ca: '# Benvingut\n\n**Hola món**\n\nAixò és ***molt important***.',
    points: 100,
    tags: ['bold', 'italic', 'fix_errors'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 3 — Llistes / Listas
// ─────────────────────────────────────────────────────────────────────────────

const ch3: Exercise[] = [
  {
    id: 'ch3-ex1',
    chapterId: 'ch3',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Primera llista',
    title_es: 'Primera lista',
    instruction_ca: 'Crea una llista desordenada amb tres fruites: Poma, Plàtan, Taronja.',
    instruction_es: 'Crea una lista desordenada con tres frutas: Manzana, Plátano, Naranja.',
    hints_ca: [
      'Els elements de llista desordenada comencen amb - (guió) seguit d\'un espai.',
      'Cada element ha d\'estar en una línia separada.',
    ],
    hints_es: [
      'Los elementos de lista desordenada empiezan con - (guión) seguido de un espacio.',
      'Cada elemento debe estar en una línea separada.',
    ],
    solution: '- Manzana\n- Plátano\n- Naranja',
    solution_ca: '- Poma\n- Plàtan\n- Taronja',
    points: 100,
    tags: ['list', 'unordered'],
  },
  {
    id: 'ch3-ex2',
    chapterId: 'ch3',
    number: 2,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Llista ordenada',
    title_es: 'Lista ordenada',
    instruction_ca: 'Crea una llista ordenada amb els passos per fer un document Markdown: 1) Obre un editor, 2) Escriu Markdown, 3) Previsualitza el resultat.',
    instruction_es: 'Crea una lista ordenada con los pasos para hacer un documento Markdown: 1) Abre un editor, 2) Escribe Markdown, 3) Previsualiza el resultado.',
    hints_ca: [
      'Les llistes ordenades comencen amb un número seguit d\'un punt i un espai: 1. ',
      'Markdown numera automàticament, però és bona pràctica posar els números correctes.',
    ],
    hints_es: [
      'Las listas ordenadas empiezan con un número seguido de un punto y un espacio: 1. ',
      'Markdown numera automáticamente, pero es buena práctica poner los números correctos.',
    ],
    solution: '1. Abre un editor\n2. Escribe Markdown\n3. Previsualiza el resultado',
    solution_ca: '1. Obre un editor\n2. Escriu Markdown\n3. Previsualitza el resultat',
    points: 100,
    tags: ['list', 'ordered'],
  },
  {
    id: 'ch3-ex3',
    chapterId: 'ch3',
    number: 3,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Llista imbricada',
    title_es: 'Lista anidada',
    instruction_ca: 'Crea una llista imbricada de menjar: Fruites (Poma, Pera), Verdures (Pastanaga, Enciam).',
    instruction_es: 'Crea una lista anidada de alimentos: Frutas (Manzana, Pera), Verduras (Zanahoria, Lechuga).',
    hints_ca: [
      'Per imbricar, afegeix 2 espais (o una tabulació) davant del guió.',
      'Els subelements queden indentats respecte al pare.',
    ],
    hints_es: [
      'Para anidar, agrega 2 espacios (o una tabulación) delante del guión.',
      'Los subelementos quedan indentados respecto al padre.',
    ],
    solution: '- Frutas\n  - Manzana\n  - Pera\n- Verduras\n  - Zanahoria\n  - Lechuga',
    solution_ca: '- Fruites\n  - Poma\n  - Pera\n- Verdures\n  - Pastanaga\n  - Enciam',
    points: 100,
    tags: ['list', 'nested'],
  },
  {
    id: 'ch3-ex4',
    chapterId: 'ch3',
    number: 4,
    type: 'visual_to_markdown',
    difficulty: 'medium',
    title_ca: 'Reprodueix la llista',
    title_es: 'Reproduce la lista',
    instruction_ca: 'Reprodueix exactament la llista que veus.',
    instruction_es: 'Reproduce exactamente la lista que ves.',
    expectedMarkdown: '## Mis lenguajes favoritos\n\n1. Python\n2. JavaScript\n3. TypeScript\n\n## Por aprender\n\n- Rust\n- Go\n- Swift',
    hints_ca: [
      'Hi ha dues seccions: una amb llista ordenada i una amb desordenada.',
      'Observa si els elements estan numerats o amb guions.',
    ],
    hints_es: [
      'Hay dos secciones: una con lista ordenada y una con desordenada.',
      'Observa si los elementos están numerados o con guiones.',
    ],
    solution: '## Mis lenguajes favoritos\n\n1. Python\n2. JavaScript\n3. TypeScript\n\n## Por aprender\n\n- Rust\n- Go\n- Swift',
    solution_ca: '## Mis lenguajes favoritos\n\n1. Python\n2. JavaScript\n3. TypeScript\n\n## Por aprender\n\n- Rust\n- Go\n- Swift',
    points: 100,
    tags: ['list', 'ordered', 'unordered', 'visual_to_markdown'],
  },
  {
    id: 'ch3-ex5',
    chapterId: 'ch3',
    number: 5,
    type: 'challenge',
    difficulty: 'hard',
    title_ca: 'Perfil d\'estudiant',
    title_es: 'Perfil de estudiante',
    instruction_ca: 'Reprodueix exactament el perfil d\'estudiant que veus, amb tots els nivells de llista i els formats de text.',
    instruction_es: 'Reproduce exactamente el perfil de estudiante que ves, con todos los niveles de lista y los formatos de texto.',
    expectedMarkdown: '## Perfil del estudiante\n\n**Nombre:** Laura\n\n### Intereses\n\n- Programación\n  - Frontend\n  - Backend\n- Música\n- Fotografía\n\n### Objetivos\n\n1. Aprender Markdown\n2. Crear mi portafolio\n3. Conseguir mi primer empleo',
    hints_ca: [
      'Observa que hi ha llistes imbricades (subnivells) i llistes ordenades.',
      'Fixa\'t en els formats de text: quines paraules estan en negreta.',
      'La llista d\'Interesos té subelements indentats.',
    ],
    hints_es: [
      'Observa que hay listas anidadas (subniveles) y listas ordenadas.',
      'Fíjate en los formatos de texto: qué palabras están en negrita.',
      'La lista de Intereses tiene subelementos indentados.',
    ],
    solution: '## Perfil del estudiante\n\n**Nombre:** Laura\n\n### Intereses\n\n- Programación\n  - Frontend\n  - Backend\n- Música\n- Fotografía\n\n### Objetivos\n\n1. Aprender Markdown\n2. Crear mi portafolio\n3. Conseguir mi primer empleo',
    solution_ca: '## Perfil de l\'estudiant\n\n**Nom:** Laura\n\n### Interessos\n\n- Programació\n  - Frontend\n  - Backend\n- Música\n- Fotografia\n\n### Objectius\n\n1. Aprendre Markdown\n2. Crear el meu portafoli\n3. Aconseguir la meva primera feina',
    points: 100,
    tags: ['list', 'nested', 'bold', 'heading', 'challenge'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 4 — Enllaços / Enlaces
// ─────────────────────────────────────────────────────────────────────────────

const ch4: Exercise[] = [
  {
    id: 'ch4-ex1',
    chapterId: 'ch4',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'El teu primer enllaç',
    title_es: 'Tu primer enlace',
    instruction_ca: 'Crea un enllaç al text "Visita Wikipedia" que porti a https://www.wikipedia.org/',
    instruction_es: 'Crea un enlace al texto "Visita Wikipedia" que lleve a https://www.wikipedia.org/',
    hints_ca: [
      'Els enllaços en Markdown segueixen la sintaxi: [text](url)',
      'El text va entre corxets i la URL entre parèntesis, sense espais entre ells.',
    ],
    hints_es: [
      'Los enlaces en Markdown siguen la sintaxis: [texto](url)',
      'El texto va entre corchetes y la URL entre paréntesis, sin espacios entre ellos.',
    ],
    solution: '[Visita Wikipedia](https://www.wikipedia.org/)',
    solution_ca: '[Visita Wikipedia](https://www.wikipedia.org/)',
    points: 100,
    tags: ['link'],
  },
  {
    id: 'ch4-ex2',
    chapterId: 'ch4',
    number: 2,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Múltiples enllaços',
    title_es: 'Múltiples enlaces',
    instruction_ca: 'Crea una llista amb tres recursos de programació: Python (https://python.org), MDN (https://developer.mozilla.org) i GitHub (https://github.com).',
    instruction_es: 'Crea una lista con tres recursos de programación: Python (https://python.org), MDN (https://developer.mozilla.org) y GitHub (https://github.com).',
    hints_ca: [
      'Cada element de la llista ha de contenir un enllaç complet.',
      'Recorda la sintaxi: - [text](url)',
    ],
    hints_es: [
      'Cada elemento de la lista debe contener un enlace completo.',
      'Recuerda la sintaxis: - [texto](url)',
    ],
    solution: '- [Python](https://python.org)\n- [MDN](https://developer.mozilla.org)\n- [GitHub](https://github.com)',
    solution_ca: '- [Python](https://python.org)\n- [MDN](https://developer.mozilla.org)\n- [GitHub](https://github.com)',
    points: 100,
    tags: ['link', 'list'],
  },
  {
    id: 'ch4-ex3',
    chapterId: 'ch4',
    number: 3,
    type: 'visual_to_markdown',
    difficulty: 'medium',
    title_ca: 'Reprodueix la targeta de recursos',
    title_es: 'Reproduce la tarjeta de recursos',
    instruction_ca: 'Reprodueix exactament el document amb els enllaços.',
    instruction_es: 'Reproduce exactamente el documento con los enlaces.',
    expectedMarkdown: '## Recursos de aprendizaje\n\nPara aprender programación, visita [freeCodeCamp](https://www.freecodecamp.org/) o [The Odin Project](https://www.theodinproject.com/).\n\n### Documentación oficial\n\n- [HTML](https://developer.mozilla.org/es/docs/Web/HTML)\n- [CSS](https://developer.mozilla.org/es/docs/Web/CSS)\n- [JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)',
    hints_ca: [
      'Hi ha enlaces dins d\'un paràgraf i dintre d\'una llista.',
      'La sintaxi és la mateixa en tots dos casos: [text](url)',
    ],
    hints_es: [
      'Hay enlaces dentro de un párrafo y dentro de una lista.',
      'La sintaxis es la misma en ambos casos: [texto](url)',
    ],
    solution: '## Recursos de aprendizaje\n\nPara aprender programación, visita [freeCodeCamp](https://www.freecodecamp.org/) o [The Odin Project](https://www.theodinproject.com/).\n\n### Documentación oficial\n\n- [HTML](https://developer.mozilla.org/es/docs/Web/HTML)\n- [CSS](https://developer.mozilla.org/es/docs/Web/CSS)\n- [JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)',
    solution_ca: '## Recursos d\'aprenentatge\n\nPer aprendre programació, visita [freeCodeCamp](https://www.freecodecamp.org/) o [The Odin Project](https://www.theodinproject.com/).\n\n### Documentació oficial\n\n- [HTML](https://developer.mozilla.org/es/docs/Web/HTML)\n- [CSS](https://developer.mozilla.org/es/docs/Web/CSS)\n- [JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)',
    points: 100,
    tags: ['link', 'list', 'visual_to_markdown'],
  },
  {
    id: 'ch4-ex4',
    chapterId: 'ch4',
    number: 4,
    type: 'fix_errors',
    difficulty: 'medium',
    title_ca: 'Corregeix els enllaços',
    title_es: 'Corrige los enlaces',
    instruction_ca: 'El Markdown següent té errors en els enllaços. Corrígelo.',
    instruction_es: 'El siguiente Markdown tiene errores en los enlaces. Corrígelo.',
    starterMarkdown: '# Mis webs favoritas\n\n[Google](google.com\n\n[GitHub]https://github.com\n\n- [Wikipedia](https://wikipedia.org)',
    hints_ca: [
      'Un enllaç necessita el parèntesi de tancament: [text](url)',
      'La URL ha d\'estar dins dels parèntesis, no fora.',
    ],
    hints_es: [
      'Un enlace necesita el paréntesis de cierre: [texto](url)',
      'La URL debe estar dentro de los paréntesis, no fuera.',
    ],
    solution: '# Mis webs favoritas\n\n[Google](https://google.com)\n\n[GitHub](https://github.com)\n\n- [Wikipedia](https://wikipedia.org)',
    solution_ca: '# Les meves webs preferides\n\n[Google](https://google.com)\n\n[GitHub](https://github.com)\n\n- [Wikipedia](https://wikipedia.org)',
    points: 100,
    tags: ['link', 'fix_errors'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 5 — Imatges / Imágenes
// ─────────────────────────────────────────────────────────────────────────────

const ch5: Exercise[] = [
  {
    id: 'ch5-ex1',
    chapterId: 'ch5',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'La teva primera imatge',
    title_es: 'Tu primera imagen',
    instruction_ca: 'Insereix una imatge amb text alternatiu "Logo de Markdown" i URL "https://upload.wikimedia.org/wikipedia/commons/4/48/Markdown-mark.svg".',
    instruction_es: 'Inserta una imagen con texto alternativo "Logo de Markdown" y URL "https://upload.wikimedia.org/wikipedia/commons/4/48/Markdown-mark.svg".',
    hints_ca: [
      'Les imatges s\'escriuen igual que els enllaços però amb un ! al davant.',
      'Sintaxi: ![text alternatiu](url)',
    ],
    hints_es: [
      'Las imágenes se escriben igual que los enlaces pero con un ! delante.',
      'Sintaxis: ![texto alternativo](url)',
    ],
    solution: '![Logo de Markdown](https://upload.wikimedia.org/wikipedia/commons/4/48/Markdown-mark.svg)',
    solution_ca: '![Logo de Markdown](https://upload.wikimedia.org/wikipedia/commons/4/48/Markdown-mark.svg)',
    points: 100,
    tags: ['image'],
  },
  {
    id: 'ch5-ex2',
    chapterId: 'ch5',
    number: 2,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Imatge amb context',
    title_es: 'Imagen con contexto',
    instruction_ca: 'Crea un document amb un títol "Galeria", un paràgraf "Les meves fotos preferides:" i una imatge de placeholder (https://picsum.photos/400/200) amb text alternatiu "Foto de paisatge".',
    instruction_es: 'Crea un documento con un título "Galería", un párrafo "Mis fotos preferidas:" y una imagen de placeholder (https://picsum.photos/400/200) con texto alternativo "Foto de paisaje".',
    hints_ca: [
      'Recorda la diferència: [text](url) és un enllaç, ![alt](url) és una imatge.',
      'L\'ordre: títol, paràgraf, imatge.',
    ],
    hints_es: [
      'Recuerda la diferencia: [texto](url) es un enlace, ![alt](url) es una imagen.',
      'El orden: título, párrafo, imagen.',
    ],
    solution: '# Galería\n\nMis fotos preferidas:\n\n![Foto de paisaje](https://picsum.photos/400/200)',
    solution_ca: '# Galeria\n\nLes meves fotos preferides:\n\n![Foto de paisatge](https://picsum.photos/400/200)',
    points: 100,
    tags: ['image', 'heading', 'paragraph'],
  },
  {
    id: 'ch5-ex3',
    chapterId: 'ch5',
    number: 3,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Imatge clicable',
    title_es: 'Imagen clicable',
    instruction_ca: 'Crea una imatge (https://picsum.photos/200/200, alt "Avatar") que sigui un enllaç cap a https://github.com. (Pista: pots imbricar la sintaxi d\'imatge dins de la sintaxi d\'enllaç.)',
    instruction_es: 'Crea una imagen (https://picsum.photos/200/200, alt "Avatar") que sea un enlace hacia https://github.com. (Pista: puedes anidar la sintaxis de imagen dentro de la sintaxis de enlace.)',
    hints_ca: [
      'La sintaxi és: [![alt](url_imatge)](url_destí)',
      'L\'exclamació ! va dins dels corxets de l\'enllaç.',
    ],
    hints_es: [
      'La sintaxis es: [![alt](url_imagen)](url_destino)',
      'El signo ! va dentro de los corchetes del enlace.',
    ],
    solution: '[![Avatar](https://picsum.photos/200/200)](https://github.com)',
    solution_ca: '[![Avatar](https://picsum.photos/200/200)](https://github.com)',
    points: 100,
    tags: ['image', 'link'],
  },
  {
    id: 'ch5-ex4',
    chapterId: 'ch5',
    number: 4,
    type: 'markdown_to_visual',
    difficulty: 'easy',
    title_ca: 'Quin resultat apareix?',
    title_es: '¿Qué resultado aparece?',
    instruction_ca: 'Observa aquest Markdown. Quin resultat produeix?',
    instruction_es: 'Observa este Markdown. ¿Qué resultado produce?',
    starterMarkdown: '![Gato](https://placecats.com/200/200)',
    options: [
      { id: 'a', label_ca: 'Un enllaç amb el text "Gato"', label_es: 'Un enlace con el texto "Gato"', isCorrect: false },
      { id: 'b', label_ca: 'Una imatge d\'un gat', label_es: 'Una imagen de un gato', isCorrect: true },
      { id: 'c', label_ca: 'El text literal "![Gato](https://...)"', label_es: 'El texto literal "![Gato](https://...)"', isCorrect: false },
      { id: 'd', label_ca: 'Un botó que diu "Gato"', label_es: 'Un botón que dice "Gato"', isCorrect: false },
    ],
    correctOption: 'b',
    hints_ca: [
      'El ! al davant indica que és una imatge, no un enllaç.',
    ],
    hints_es: [
      'El ! delante indica que es una imagen, no un enlace.',
    ],
    solution: '![Gato](https://placecats.com/200/200)',
    solution_ca: '![Gat](https://placecats.com/200/200)',
    points: 100,
    tags: ['image', 'markdown_to_visual'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 6 — Codi / Código
// ─────────────────────────────────────────────────────────────────────────────

const ch6: Exercise[] = [
  {
    id: 'ch6-ex1',
    chapterId: 'ch6',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Codi inline',
    title_es: 'Código inline',
    instruction_ca: 'Escriu la frase: "Utilitza la funció print() per mostrar text en Python." on "print()" estigui formatat com a codi.',
    instruction_es: 'Escribe la frase: "Usa la función print() para mostrar texto en Python." donde "print()" esté formateado como código.',
    hints_ca: [
      'El codi inline s\'escriu entre cometes inverses (`backticks`).',
      'Exemple: `print()`',
    ],
    hints_es: [
      'El código inline se escribe entre comillas inversas (`backticks`).',
      'Ejemplo: `print()`',
    ],
    solution: 'Usa la función `print()` para mostrar texto en Python.',
    solution_ca: 'Utilitza la funció `print()` per mostrar text en Python.',
    points: 100,
    tags: ['code', 'inline'],
  },
  {
    id: 'ch6-ex2',
    chapterId: 'ch6',
    number: 2,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Bloc de codi Python',
    title_es: 'Bloque de código Python',
    instruction_ca: 'Crea un bloc de codi Python que contingui:\nprint("Hola mundo")\nname = "Markdown"\nprint(f"Aprendo {name}")',
    instruction_es: 'Crea un bloque de código Python que contenga:\nprint("Hola mundo")\nname = "Markdown"\nprint(f"Aprendo {name}")',
    hints_ca: [
      'Els blocs de codi s\'escriuen entre triple backtick (```).',
      'Indica el llenguatge just després dels primers tres backticks: ```python',
    ],
    hints_es: [
      'Los bloques de código se escriben entre triple backtick (```).',
      'Indica el lenguaje justo después de los primeros tres backticks: ```python',
    ],
    solution: '```python\nprint("Hola mundo")\nname = "Markdown"\nprint(f"Aprendo {name}")\n```',
    solution_ca: '```python\nprint("Hola món")\nname = "Markdown"\nprint(f"Aprenc {name}")\n```',
    points: 100,
    tags: ['code', 'block', 'fenced'],
  },
  {
    id: 'ch6-ex3',
    chapterId: 'ch6',
    number: 3,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Codi inline i bloc combinats',
    title_es: 'Código inline y bloque combinados',
    instruction_ca: 'Crea un document que expliqui la funció `console.log()` i mostri un exemple com a bloc de codi JavaScript.',
    instruction_es: 'Crea un documento que explique la función `console.log()` y muestre un ejemplo como bloque de código JavaScript.',
    hints_ca: [
      'Usa el codi inline per mencionar la funció en el text.',
      'Usa el bloc de codi per mostrar l\'exemple complet.',
    ],
    hints_es: [
      'Usa el código inline para mencionar la función en el texto.',
      'Usa el bloque de código para mostrar el ejemplo completo.',
    ],
    solution: '## La función `console.log()`\n\nLa función `console.log()` muestra mensajes en la consola del navegador.\n\n```javascript\nconsole.log("Hola desde JavaScript");\nconsole.log(42);\n```',
    solution_ca: '## La funció `console.log()`\n\nLa funció `console.log()` mostra missatges a la consola del navegador.\n\n```javascript\nconsole.log("Hola des de JavaScript");\nconsole.log(42);\n```',
    points: 100,
    tags: ['code', 'inline', 'block'],
  },
  {
    id: 'ch6-ex4',
    chapterId: 'ch6',
    number: 4,
    type: 'visual_to_markdown',
    difficulty: 'hard',
    title_ca: 'Reprodueix la documentació',
    title_es: 'Reproduce la documentación',
    instruction_ca: 'Reprodueix exactament aquest fragment de documentació tècnica.',
    instruction_es: 'Reproduce exactamente este fragmento de documentación técnica.',
    expectedMarkdown: '## Instalación\n\nInstala el paquete con `npm install marked`.\n\n```bash\nnpm install marked\nnpm install dompurify\n```\n\n## Uso básico\n\n```javascript\nimport { marked } from "marked";\nconst html = marked("# Hola mundo");\n```',
    hints_ca: [
      'Hi ha codi inline i blocs de codi de dos llenguatges diferents.',
      'Observa que el primer bloc és bash i el segon és javascript.',
    ],
    hints_es: [
      'Hay código inline y bloques de código de dos lenguajes diferentes.',
      'Observa que el primer bloque es bash y el segundo es javascript.',
    ],
    solution: '## Instalación\n\nInstala el paquete con `npm install marked`.\n\n```bash\nnpm install marked\nnpm install dompurify\n```\n\n## Uso básico\n\n```javascript\nimport { marked } from "marked";\nconst html = marked("# Hola mundo");\n```',
    solution_ca: '## Instalación\n\nInstala el paquete con `npm install marked`.\n\n```bash\nnpm install marked\nnpm install dompurify\n```\n\n## Uso básico\n\n```javascript\nimport { marked } from "marked";\nconst html = marked("# Hola mundo");\n```',
    points: 100,
    tags: ['code', 'inline', 'block', 'visual_to_markdown'],
  },
  {
    id: 'ch6-ex5',
    chapterId: 'ch6',
    number: 5,
    type: 'fix_errors',
    difficulty: 'medium',
    title_ca: 'Corregeix el codi',
    title_es: 'Corrige el código',
    instruction_ca: 'El Markdown té errors en el format del codi. Corrígelo.',
    instruction_es: 'El Markdown tiene errores en el formato del código. Corrígelo.',
    starterMarkdown: '## Ejemplo\n\nUsa la función `print() para imprimir.\n\n```\ndef saludar(nombre):\n    print(f"Hola {nombre}")\n```',
    hints_ca: [
      'El codi inline necessita un backtick d\'obertura i un de tancament.',
      'Els blocs de codi haurien d\'indicar el llenguatge (python).',
    ],
    hints_es: [
      'El código inline necesita un backtick de apertura y uno de cierre.',
      'Los bloques de código deberían indicar el lenguaje (python).',
    ],
    solution: '## Ejemplo\n\nUsa la función `print()` para imprimir.\n\n```python\ndef saludar(nombre):\n    print(f"Hola {nombre}")\n```',
    solution_ca: '## Exemple\n\nUtilitza la funció `print()` per imprimir.\n\n```python\ndef saludar(nom):\n    print(f"Hola {nom}")\n```',
    points: 100,
    tags: ['code', 'fix_errors'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 7 — Cites / Citas
// ─────────────────────────────────────────────────────────────────────────────

const ch7: Exercise[] = [
  {
    id: 'ch7-ex1',
    chapterId: 'ch7',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'La teva primera cita',
    title_es: 'Tu primera cita',
    instruction_ca: 'Crea una cita que digui: "Aprender haciendo es la mejor forma de aprender."',
    instruction_es: 'Crea una cita que diga: "Aprender haciendo es la mejor forma de aprender."',
    hints_ca: [
      'Les cites comencen amb el símbol > seguit d\'un espai.',
      'Exemple: > Aquí va la cita.',
    ],
    hints_es: [
      'Las citas empiezan con el símbolo > seguido de un espacio.',
      'Ejemplo: > Aquí va la cita.',
    ],
    solution: '> Aprender haciendo es la mejor forma de aprender.',
    solution_ca: '> Aprendre fent és la millor manera d\'aprendre.',
    points: 100,
    tags: ['blockquote'],
  },
  {
    id: 'ch7-ex2',
    chapterId: 'ch7',
    number: 2,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Cita multilínia',
    title_es: 'Cita multilínea',
    instruction_ca: 'Crea una cita que ocupi dues línies:\nPrimera línia: "El conocimiento es poder."\nSegona línia: "— Francis Bacon"',
    instruction_es: 'Crea una cita que ocupe dos líneas:\nPrimera línea: "El conocimiento es poder."\nSegunda línea: "— Francis Bacon"',
    hints_ca: [
      'Per a una cita multilínia, cada línia ha de començar amb >.',
      'Pots deixar una línia amb > buit per separar paràgrafs dins de la cita.',
    ],
    hints_es: [
      'Para una cita multilínea, cada línea debe empezar con >.',
      'Puedes dejar una línea con > vacío para separar párrafos dentro de la cita.',
    ],
    solution: '> El conocimiento es poder.\n> \n> — Francis Bacon',
    solution_ca: '> El coneixement és poder.\n> \n> — Francis Bacon',
    points: 100,
    tags: ['blockquote', 'multiline'],
  },
  {
    id: 'ch7-ex3',
    chapterId: 'ch7',
    number: 3,
    type: 'visual_to_markdown',
    difficulty: 'medium',
    title_ca: 'Reprodueix el document amb cites',
    title_es: 'Reproduce el documento con citas',
    instruction_ca: 'Reprodueix exactament el document que veus.',
    instruction_es: 'Reproduce exactamente el documento que ves.',
    expectedMarkdown: '## Frases inspiradoras\n\n> La imaginación es más importante que el conocimiento.\n> \n> — Albert Einstein\n\n> En medio de la dificultad yace la oportunidad.\n> \n> — Albert Einstein',
    hints_ca: [
      'Hi ha dos blocs de cita separats.',
      'Cada cita té dues línies: la frase i l\'autor.',
    ],
    hints_es: [
      'Hay dos bloques de cita separados.',
      'Cada cita tiene dos líneas: la frase y el autor.',
    ],
    solution: '## Frases inspiradoras\n\n> La imaginación es más importante que el conocimiento.\n> \n> — Albert Einstein\n\n> En medio de la dificultad yace la oportunidad.\n> \n> — Albert Einstein',
    solution_ca: '## Frases inspiradoras\n\n> La imaginación es más importante que el conocimiento.\n> \n> — Albert Einstein\n\n> En medio de la dificultad yace la oportunidad.\n> \n> — Albert Einstein',
    points: 100,
    tags: ['blockquote', 'visual_to_markdown'],
  },
  {
    id: 'ch7-ex4',
    chapterId: 'ch7',
    number: 4,
    type: 'challenge',
    difficulty: 'hard',
    title_ca: 'Cita amb format',
    title_es: 'Cita con formato',
    instruction_ca: 'Reprodueix aquest document que combina cites, negreta i cursiva.',
    instruction_es: 'Reproduce este documento que combina citas, negrita y cursiva.',
    expectedMarkdown: '## Sobre el aprendizaje\n\n> **"La educación es el arma más poderosa que puedes usar para cambiar el mundo."**\n> \n> — *Nelson Mandela*\n\nEsta frase nos recuerda la importancia de **aprender constantemente**.',
    hints_ca: [
      'Pots usar negreta i cursiva dins d\'una cita.',
      'El text de la cita té negreta i l\'autor té cursiva.',
    ],
    hints_es: [
      'Puedes usar negrita y cursiva dentro de una cita.',
      'El texto de la cita tiene negrita y el autor tiene cursiva.',
    ],
    solution: '## Sobre el aprendizaje\n\n> **"La educación es el arma más poderosa que puedes usar para cambiar el mundo."**\n> \n> — *Nelson Mandela*\n\nEsta frase nos recuerda la importancia de **aprender constantemente**.',
    solution_ca: '## Sobre el aprendizaje\n\n> **"La educación es el arma más poderosa que puedes usar para cambiar el mundo."**\n> \n> — *Nelson Mandela*\n\nEsta frase nos recuerda la importancia de **aprender constantemente**.',
    points: 100,
    tags: ['blockquote', 'bold', 'italic', 'challenge'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 8 — Línies horitzontals / Líneas horizontales
// ─────────────────────────────────────────────────────────────────────────────

const ch8: Exercise[] = [
  {
    id: 'ch8-ex1',
    chapterId: 'ch8',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Primera línia horitzontal',
    title_es: 'Primera línea horizontal',
    instruction_ca: 'Crea un document amb el títol "Secciones", una línia horitzontal i un paràgraf "Primera sección".',
    instruction_es: 'Crea un documento con el título "Secciones", una línea horizontal y un párrafo "Primera sección".',
    hints_ca: [
      'Les línies horitzontals s\'escriuen amb --- (tres guions), *** o ___.',
      'Ha d\'haver-hi una línia en blanc abans i després del ---.',
    ],
    hints_es: [
      'Las líneas horizontales se escriben con --- (tres guiones), *** o ___.',
      'Debe haber una línea en blanco antes y después del ---.',
    ],
    solution: '# Secciones\n\n---\n\nPrimera sección',
    solution_ca: '# Seccions\n\n---\n\nPrimera secció',
    points: 100,
    tags: ['hr', 'horizontal_rule'],
  },
  {
    id: 'ch8-ex2',
    chapterId: 'ch8',
    number: 2,
    type: 'visual_to_markdown',
    difficulty: 'medium',
    title_ca: 'Document estructurat amb separadors',
    title_es: 'Documento estructurado con separadores',
    instruction_ca: 'Reprodueix exactament el document que veus, amb les seccions separades per línies horitzontals.',
    instruction_es: 'Reproduce exactamente el documento que ves, con las secciones separadas por líneas horizontales.',
    expectedMarkdown: '# Mi currículum\n\n## Educación\n\nGrado en Informática (2020-2024)\n\n---\n\n## Experiencia\n\nDesarrollador Junior (2024-presente)\n\n---\n\n## Habilidades\n\n- JavaScript\n- Python\n- Markdown',
    hints_ca: [
      'Les seccions estan separades per ---, que produeix una línia horitzontal.',
      'Compta quantes línies horitzontals hi ha.',
    ],
    hints_es: [
      'Las secciones están separadas por ---, que produce una línea horizontal.',
      'Cuenta cuántas líneas horizontales hay.',
    ],
    solution: '# Mi currículum\n\n## Educación\n\nGrado en Informática (2020-2024)\n\n---\n\n## Experiencia\n\nDesarrollador Junior (2024-presente)\n\n---\n\n## Habilidades\n\n- JavaScript\n- Python\n- Markdown',
    solution_ca: '# Mi currículum\n\n## Educación\n\nGrado en Informática (2020-2024)\n\n---\n\n## Experiencia\n\nDesarrollador Junior (2024-presente)\n\n---\n\n## Habilidades\n\n- JavaScript\n- Python\n- Markdown',
    points: 100,
    tags: ['hr', 'heading', 'list', 'visual_to_markdown'],
  },
  {
    id: 'ch8-ex3',
    chapterId: 'ch8',
    number: 3,
    type: 'challenge',
    difficulty: 'hard',
    title_ca: 'Organitza el document',
    title_es: 'Organiza el documento',
    instruction_ca: 'Crea un document ben estructurat per a una recepta de cuina, amb separadors entre les seccions.',
    instruction_es: 'Crea un documento bien estructurado para una receta de cocina, con separadores entre las secciones.',
    expectedMarkdown: '# Gazpacho andaluz\n\n*Receta tradicional española*\n\n---\n\n## Ingredientes\n\n- 1 kg de tomates maduros\n- 1 pepino\n- 1 pimiento verde\n- 2 dientes de ajo\n- Aceite de oliva\n\n---\n\n## Preparación\n\n1. Lavar y trocear las verduras\n2. Triturar todo junto\n3. Añadir aceite y sal al gusto\n4. Refrigerar durante 2 horas\n\n---\n\n> *Sirve bien frío. Es el plato perfecto para el verano.*',
    hints_ca: [
      'El document té tres seccions separades per ---.',
      'Hi ha ingredients com a llista desordenada i preparació com a llista ordenada.',
    ],
    hints_es: [
      'El documento tiene tres secciones separadas por ---.',
      'Hay ingredientes como lista desordenada y preparación como lista ordenada.',
    ],
    solution: '# Gazpacho andaluz\n\n*Receta tradicional española*\n\n---\n\n## Ingredientes\n\n- 1 kg de tomates maduros\n- 1 pepino\n- 1 pimiento verde\n- 2 dientes de ajo\n- Aceite de oliva\n\n---\n\n## Preparación\n\n1. Lavar y trocear las verduras\n2. Triturar todo junto\n3. Añadir aceite y sal al gusto\n4. Refrigerar durante 2 horas\n\n---\n\n> *Sirve bien frío. Es el plato perfecto para el verano.*',
    solution_ca: '# Gazpacho andaluz\n\n*Receta tradicional española*\n\n---\n\n## Ingredientes\n\n- 1 kg de tomates maduros\n- 1 pepino\n- 1 pimiento verde\n- 2 dientes de ajo\n- Aceite de oliva\n\n---\n\n## Preparación\n\n1. Lavar y trocear las verduras\n2. Triturar todo junto\n3. Añadir aceite y sal al gusto\n4. Refrigerar durante 2 horas\n\n---\n\n> *Sirve bien frío. Es el plato perfecto para el verano.*',
    points: 100,
    tags: ['hr', 'heading', 'list', 'blockquote', 'challenge'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 9 — Taules / Tablas
// ─────────────────────────────────────────────────────────────────────────────

const ch9: Exercise[] = [
  {
    id: 'ch9-ex1',
    chapterId: 'ch9',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'La teva primera taula',
    title_es: 'Tu primera tabla',
    instruction_ca: 'Crea una taula simple amb dues columnes (Nom, Edat) i tres files: Ana-20, Luis-22, Marta-19.',
    instruction_es: 'Crea una tabla simple con dos columnas (Nombre, Edad) y tres filas: Ana-20, Luis-22, Marta-19.',
    hints_ca: [
      'Les taules en Markdown (GFM) usen | per separar columnes.',
      'La segona fila usa |---|---| per indicar que és la fila de separació de capçaleres.',
    ],
    hints_es: [
      'Las tablas en Markdown (GFM) usan | para separar columnas.',
      'La segunda fila usa |---|---| para indicar que es la fila de separación de encabezados.',
    ],
    solution: '| Nombre | Edad |\n|---|---|\n| Ana | 20 |\n| Luis | 22 |\n| Marta | 19 |',
    solution_ca: '| Nom | Edat |\n|---|---|\n| Ana | 20 |\n| Luis | 22 |\n| Marta | 19 |',
    points: 100,
    tags: ['table', 'gfm'],
  },
  {
    id: 'ch9-ex2',
    chapterId: 'ch9',
    number: 2,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Taula amb alineació',
    title_es: 'Tabla con alineación',
    instruction_ca: 'Crea una taula de preus amb Producte (alineat esquerra), Preu (alineat dreta) i Disponible (centrat). Tres productes: Portàtil-999€-Sí, Ratolí-25€-Sí, Teclat-49€-No.',
    instruction_es: 'Crea una tabla de precios con Producto (alineado izquierda), Precio (alineado derecha) y Disponible (centrado). Tres productos: Portátil-999€-Sí, Ratón-25€-Sí, Teclado-49€-No.',
    hints_ca: [
      'L\'alineació s\'indica a la fila de separació: |:---| (esquerra), |---:| (dreta), |:---:| (centre).',
      'La primera columna per defecte ja és esquerra.',
    ],
    hints_es: [
      'La alineación se indica en la fila de separación: |:---| (izquierda), |---:| (derecha), |:---:| (centro).',
      'La primera columna por defecto ya es izquierda.',
    ],
    solution: '| Producto | Precio | Disponible |\n|:---|---:|:---:|\n| Portátil | 999€ | Sí |\n| Ratón | 25€ | Sí |\n| Teclado | 49€ | No |',
    solution_ca: '| Producte | Preu | Disponible |\n|:---|---:|:---:|\n| Portàtil | 999€ | Sí |\n| Ratolí | 25€ | Sí |\n| Teclat | 49€ | No |',
    points: 100,
    tags: ['table', 'gfm', 'alignment'],
  },
  {
    id: 'ch9-ex3',
    chapterId: 'ch9',
    number: 3,
    type: 'visual_to_markdown',
    difficulty: 'hard',
    title_ca: 'Reprodueix la taula',
    title_es: 'Reproduce la tabla',
    instruction_ca: 'Reprodueix exactament la taula que veus.',
    instruction_es: 'Reproduce exactamente la tabla que ves.',
    expectedMarkdown: '## Lenguajes de programación\n\n| Lenguaje | Año | Uso principal |\n|---|---|---|\n| Python | 1991 | Ciencia de datos |\n| JavaScript | 1995 | Web |\n| Rust | 2010 | Sistemas |\n| TypeScript | 2012 | Web tipado |',
    hints_ca: [
      'La taula té tres columnes i quatre files de dades.',
      'Recorda la fila de separació amb els guions.',
    ],
    hints_es: [
      'La tabla tiene tres columnas y cuatro filas de datos.',
      'Recuerda la fila de separación con los guiones.',
    ],
    solution: '## Lenguajes de programación\n\n| Lenguaje | Año | Uso principal |\n|---|---|---|\n| Python | 1991 | Ciencia de datos |\n| JavaScript | 1995 | Web |\n| Rust | 2010 | Sistemas |\n| TypeScript | 2012 | Web tipado |',
    solution_ca: '## Lenguajes de programación\n\n| Lenguaje | Año | Uso principal |\n|---|---|---|\n| Python | 1991 | Ciencia de datos |\n| JavaScript | 1995 | Web |\n| Rust | 2010 | Sistemas |\n| TypeScript | 2012 | Web tipado |',
    points: 100,
    tags: ['table', 'visual_to_markdown'],
  },
  {
    id: 'ch9-ex4',
    chapterId: 'ch9',
    number: 4,
    type: 'fix_errors',
    difficulty: 'medium',
    title_ca: 'Corregeix la taula',
    title_es: 'Corrige la tabla',
    instruction_ca: 'La taula següent té errors de sintaxi. Corrígela.',
    instruction_es: 'La siguiente tabla tiene errores de sintaxis. Corrígela.',
    starterMarkdown: '| Nom | Nota\n|--- |---|\n| Anna | 9 |\n Luis | 8 |\n| Pau | 7 |',
    hints_ca: [
      'Cada fila ha de començar i acabar amb |.',
      'La capçalera també ha de tenir el | de tancament.',
    ],
    hints_es: [
      'Cada fila debe empezar y terminar con |.',
      'La cabecera también debe tener el | de cierre.',
    ],
    solution: '| Nom | Nota |\n|---|---|\n| Anna | 9 |\n| Luis | 8 |\n| Pau | 7 |',
    solution_ca: '| Nom | Nota |\n|---|---|\n| Anna | 9 |\n| Luis | 8 |\n| Pau | 7 |',
    points: 100,
    tags: ['table', 'fix_errors'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 10 — Combinació / Combinación
// ─────────────────────────────────────────────────────────────────────────────

const ch10: Exercise[] = [
  {
    id: 'ch10-ex1',
    chapterId: 'ch10',
    number: 1,
    type: 'challenge',
    difficulty: 'medium',
    title_ca: 'Fitxa de llibre',
    title_es: 'Ficha de libro',
    instruction_ca: 'Reprodueix exactament la fitxa del llibre "El Principito" que veus.',
    instruction_es: 'Reproduce exactamente la ficha del libro "El Principito" que ves.',
    expectedMarkdown: '# El Principito\n\n**Autor:** Antoine de Saint-Exupéry\n\n*El Principito* es una obra literaria publicada en 1943.\n\n### Información\n\n- Género: Novela\n- Publicación: 1943\n- Idioma original: Francés\n\n> Una historia sobre la amistad, la imaginación y la forma de ver el mundo.',
    hints_ca: [
      'El document combina títol, negreta, cursiva, llista i cita.',
      'Observa on estan els formats de text: "Autor:" en negreta, el títol del llibre en cursiva.',
      'La cita és l\'últim element del document.',
    ],
    hints_es: [
      'El documento combina título, negrita, cursiva, lista y cita.',
      'Observa dónde están los formatos de texto: "Autor:" en negrita, el título del libro en cursiva.',
      'La cita es el último elemento del documento.',
    ],
    solution: '# El Principito\n\n**Autor:** Antoine de Saint-Exupéry\n\n*El Principito* es una obra literaria publicada en 1943.\n\n### Información\n\n- Género: Novela\n- Publicación: 1943\n- Idioma original: Francés\n\n> Una historia sobre la amistad, la imaginación y la forma de ver el mundo.',
    solution_ca: '# El Principito\n\n**Autor:** Antoine de Saint-Exupéry\n\n*El Principito* es una obra literaria publicada en 1943.\n\n### Información\n\n- Género: Novela\n- Publicación: 1943\n- Idioma original: Francés\n\n> Una historia sobre la amistad, la imaginación y la forma de ver el mundo.',
    points: 100,
    tags: ['heading', 'bold', 'italic', 'list', 'blockquote', 'challenge'],
  },
  {
    id: 'ch10-ex2',
    chapterId: 'ch10',
    number: 2,
    type: 'challenge',
    difficulty: 'hard',
    title_ca: 'Guia de Python',
    title_es: 'Guía de Python',
    instruction_ca: 'Reprodueix exactament la guía de Python que veus.',
    instruction_es: 'Reproduce exactamente la guía de Python que ves.',
    expectedMarkdown: '# Guía de Python\n\nPython es un lenguaje de programación **sencillo y potente**.\n\n## Características\n\n- Fácil de aprender\n- Gran comunidad\n- Muchas bibliotecas\n\n> Python es uno de los lenguajes más utilizados en el mundo.\n\n### Ejemplo de código\n\n```python\nprint("Hola, mundo")\n```\n\n### Recursos\n\n[Documentación oficial](https://python.org)',
    hints_ca: [
      'El document té títols de tres nivells, llista, cita, bloc de codi i un enllaç.',
      'Comença amb el títol principal, després el paràgraf introductori.',
      'El bloc de codi indica el llenguatge python.',
    ],
    hints_es: [
      'El documento tiene títulos de tres niveles, lista, cita, bloque de código y un enlace.',
      'Empieza con el título principal, luego el párrafo introductorio.',
      'El bloque de código indica el lenguaje python.',
    ],
    solution: '# Guía de Python\n\nPython es un lenguaje de programación **sencillo y potente**.\n\n## Características\n\n- Fácil de aprender\n- Gran comunidad\n- Muchas bibliotecas\n\n> Python es uno de los lenguajes más utilizados en el mundo.\n\n### Ejemplo de código\n\n```python\nprint("Hola, mundo")\n```\n\n### Recursos\n\n[Documentación oficial](https://python.org)',
    solution_ca: '# Guía de Python\n\nPython es un lenguaje de programación **sencillo y potente**.\n\n## Características\n\n- Fácil de aprender\n- Gran comunidad\n- Muchas bibliotecas\n\n> Python es uno de los lenguajes más utilizados en el mundo.\n\n### Ejemplo de código\n\n```python\nprint("Hola, mundo")\n```\n\n### Recursos\n\n[Documentación oficial](https://python.org)',
    points: 100,
    tags: ['heading', 'bold', 'list', 'blockquote', 'code', 'link', 'challenge'],
  },
  {
    id: 'ch10-ex3',
    chapterId: 'ch10',
    number: 3,
    type: 'challenge',
    difficulty: 'hard',
    title_ca: 'Informe amb taula',
    title_es: 'Informe con tabla',
    instruction_ca: 'Reprodueix exactament aquest informe que inclou una taula.',
    instruction_es: 'Reproduce exactamente este informe que incluye una tabla.',
    expectedMarkdown: '# Informe de ventas Q4\n\n## Resumen\n\nEste trimestre ha sido **excepcional** con un crecimiento del *23%*.\n\n---\n\n## Resultados por región\n\n| Región | Ventas | Objetivo | Cumplido |\n|:---|---:|---:|:---:|\n| Norte | 150.000€ | 120.000€ | ✅ |\n| Sur | 89.000€ | 100.000€ | ❌ |\n| Este | 201.000€ | 180.000€ | ✅ |\n\n---\n\n> **Conclusión:** Superamos los objetivos globales del trimestre.',
    hints_ca: [
      'El document inclou un separador (---), una taula amb alineació i una cita al final.',
      'La taula té alineació: esquerra per Regió, dreta per Vendes i Objectiu, centre per Complert.',
      'La cita final té text en negreta.',
    ],
    hints_es: [
      'El documento incluye un separador (---), una tabla con alineación y una cita al final.',
      'La tabla tiene alineación: izquierda para Región, derecha para Ventas y Objetivo, centro para Cumplido.',
      'La cita final tiene texto en negrita.',
    ],
    solution: '# Informe de ventas Q4\n\n## Resumen\n\nEste trimestre ha sido **excepcional** con un crecimiento del *23%*.\n\n---\n\n## Resultados por región\n\n| Región | Ventas | Objetivo | Cumplido |\n|:---|---:|---:|:---:|\n| Norte | 150.000€ | 120.000€ | ✅ |\n| Sur | 89.000€ | 100.000€ | ❌ |\n| Este | 201.000€ | 180.000€ | ✅ |\n\n---\n\n> **Conclusión:** Superamos los objetivos globales del trimestre.',
    solution_ca: '# Informe de ventas Q4\n\n## Resumen\n\nEste trimestre ha sido **excepcional** con un crecimiento del *23%*.\n\n---\n\n## Resultados por región\n\n| Región | Ventas | Objetivo | Cumplido |\n|:---|---:|---:|:---:|\n| Norte | 150.000€ | 120.000€ | ✅ |\n| Sur | 89.000€ | 100.000€ | ❌ |\n| Este | 201.000€ | 180.000€ | ✅ |\n\n---\n\n> **Conclusión:** Superamos los objetivos globales del trimestre.',
    points: 100,
    tags: ['heading', 'bold', 'italic', 'hr', 'table', 'blockquote', 'challenge'],
  },
  {
    id: 'ch10-ex4',
    chapterId: 'ch10',
    number: 4,
    type: 'challenge',
    difficulty: 'challenge',
    title_ca: 'Pàgina de presentació completa',
    title_es: 'Página de presentación completa',
    instruction_ca: 'Reprodueix exactament aquesta pàgina de presentació d\'un projecte.',
    instruction_es: 'Reproduce exactamente esta página de presentación de un proyecto.',
    expectedMarkdown: '# TaskMaster Pro\n\n> La aplicación de gestión de tareas más **sencilla** y *eficiente* del mercado.\n\n---\n\n## ¿Por qué TaskMaster?\n\n- ✅ Interfaz intuitiva\n- ✅ Sincronización en la nube\n- ✅ Colaboración en equipo\n- ✅ Gratis para siempre\n\n---\n\n## Tecnología\n\n| Componente | Tecnología |\n|---|---|\n| Frontend | React |\n| Backend | Node.js |\n| Base de datos | PostgreSQL |\n\n---\n\n## Instalación rápida\n\n```bash\nnpm install taskmaster-pro\nnpm start\n```\n\n[Documentación completa](https://taskmaster.example.com)',
    hints_ca: [
      'El document usa tots els elements: títol, cita, separadors, llista, taula, codi i enllaç.',
      'Observa l\'ordre: Títol → Cita → --- → Seccions amb separadors → Codi → Enllaç.',
    ],
    hints_es: [
      'El documento usa todos los elementos: título, cita, separadores, lista, tabla, código y enlace.',
      'Observa el orden: Título → Cita → --- → Secciones con separadores → Código → Enlace.',
    ],
    solution: '# TaskMaster Pro\n\n> La aplicación de gestión de tareas más **sencilla** y *eficiente* del mercado.\n\n---\n\n## ¿Por qué TaskMaster?\n\n- ✅ Interfaz intuitiva\n- ✅ Sincronización en la nube\n- ✅ Colaboración en equipo\n- ✅ Gratis para siempre\n\n---\n\n## Tecnología\n\n| Componente | Tecnología |\n|---|---|\n| Frontend | React |\n| Backend | Node.js |\n| Base de datos | PostgreSQL |\n\n---\n\n## Instalación rápida\n\n```bash\nnpm install taskmaster-pro\nnpm start\n```\n\n[Documentación completa](https://taskmaster.example.com)',
    solution_ca: '# TaskMaster Pro\n\n> La aplicación de gestión de tareas más **sencilla** y *eficiente* del mercado.\n\n---\n\n## ¿Por qué TaskMaster?\n\n- ✅ Interfaz intuitiva\n- ✅ Sincronización en la nube\n- ✅ Colaboración en equipo\n- ✅ Gratis para siempre\n\n---\n\n## Tecnología\n\n| Componente | Tecnología |\n|---|---|\n| Frontend | React |\n| Backend | Node.js |\n| Base de datos | PostgreSQL |\n\n---\n\n## Instalación rápida\n\n```bash\nnpm install taskmaster-pro\nnpm start\n```\n\n[Documentación completa](https://taskmaster.example.com)',
    points: 100,
    tags: ['challenge', 'all_elements'],
  },
  {
    id: 'ch10-ex5',
    chapterId: 'ch10',
    number: 5,
    type: 'fix_errors',
    difficulty: 'hard',
    title_ca: 'Corregeix el document',
    title_es: 'Corrige el documento',
    instruction_ca: 'El document següent té múltiples errors. Troba\'ls tots i corrégelos.',
    instruction_es: 'El siguiente documento tiene múltiples errores. Encuéntralos todos y corrígelos.',
    starterMarkdown: '# Mi página\n\n**Bienvenido a mi página*\n\n- Uno\n- Dos\n  - Tres\n\n[Google](google.com\n\n| Col1 | Col2\n|---|---|\n| A | B |',
    hints_ca: [
      'Hi ha un error de negreta/cursiva (manca un * o **).',
      'Hi ha un error en l\'enllaç (falta el parèntesi de tancament).',
      'La capçalera de la taula no té el | final.',
    ],
    hints_es: [
      'Hay un error de negrita/cursiva (falta un * o **).',
      'Hay un error en el enlace (falta el paréntesis de cierre).',
      'La cabecera de la tabla no tiene el | final.',
    ],
    solution: '# Mi página\n\n**Bienvenido a mi página**\n\n- Uno\n- Dos\n  - Tres\n\n[Google](https://google.com)\n\n| Col1 | Col2 |\n|---|---|\n| A | B |',
    solution_ca: '# La meva pàgina\n\n**Benvingut a la meva pàgina**\n\n- Un\n- Dos\n  - Tres\n\n[Google](https://google.com)\n\n| Col1 | Col2 |\n|---|---|\n| A | B |',
    points: 100,
    tags: ['fix_errors', 'bold', 'link', 'table'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 11 — Markdown avançat / Markdown avanzado
// ─────────────────────────────────────────────────────────────────────────────

const ch11: Exercise[] = [
  {
    id: 'ch11-ex1',
    chapterId: 'ch11',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Llista de tasques (GFM)',
    title_es: 'Lista de tareas (GFM)',
    instruction_ca: 'Crea una llista de tasques amb: ✅ "Aprender Markdown" (completada), ⬜ "Crear mi primer README" (pendent) i ⬜ "Publicar en GitHub" (pendent).',
    instruction_es: 'Crea una lista de tareas con: ✅ "Aprender Markdown" (completada), ⬜ "Crear mi primer README" (pendiente) y ⬜ "Publicar en GitHub" (pendiente).',
    hints_ca: [
      'Les llistes de tasques GFM usen: - [x] per completat i - [ ] per pendent.',
      'Nota: aquesta característica és de GFM, no de Markdown estàndard.',
    ],
    hints_es: [
      'Las listas de tareas GFM usan: - [x] para completado y - [ ] para pendiente.',
      'Nota: esta característica es de GFM, no de Markdown estándar.',
    ],
    solution: '- [x] Aprender Markdown\n- [ ] Crear mi primer README\n- [ ] Publicar en GitHub',
    solution_ca: '- [x] Aprendre Markdown\n- [ ] Crear el meu primer README\n- [ ] Publicar a GitHub',
    points: 100,
    tags: ['checkbox', 'tasklist', 'gfm'],
  },
  {
    id: 'ch11-ex2',
    chapterId: 'ch11',
    number: 2,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Text ratllat (GFM)',
    title_es: 'Texto tachado (GFM)',
    instruction_ca: 'Escriu la frase: "El precio original era ~~99€~~ y ahora cuesta 49€." amb el text ratllat correcte.',
    instruction_es: 'Escribe la frase: "El precio original era ~~99€~~ y ahora cuesta 49€." con el texto tachado correcto.',
    hints_ca: [
      'El text ratllat en GFM s\'escriu amb doble tilde: ~~text~~.',
      'Nota: aquesta característica és de GFM.',
    ],
    hints_es: [
      'El texto tachado en GFM se escribe con doble tilde: ~~texto~~.',
      'Nota: esta característica es de GFM.',
    ],
    solution: 'El precio original era ~~99€~~ y ahora cuesta 49€.',
    solution_ca: 'El preu original era ~~99€~~ i ara costa 49€.',
    points: 100,
    tags: ['strikethrough', 'gfm'],
  },
  {
    id: 'ch11-ex3',
    chapterId: 'ch11',
    number: 3,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Escapament de caràcters',
    title_es: 'Escape de caracteres',
    instruction_ca: 'Escriu literalment el text: "Para hacer negrita usa **asteriscos** así." sense que els asteriscos es converteixin en negreta.',
    instruction_es: 'Escribe literalmente el texto: "Para hacer negrita usa **asteriscos** así." sin que los asteriscos se conviertan en negrita.',
    hints_ca: [
      'Per mostrar un caràcter Markdown literalment, posa una barra inversa \\ davant.',
      'Exemple: \\* mostrarà un asterisc literalment.',
    ],
    hints_es: [
      'Para mostrar un carácter Markdown literalmente, pon una barra inversa \\ delante.',
      'Ejemplo: \\* mostrará un asterisco literalmente.',
    ],
    solution: 'Para hacer negrita usa \\*\\*asteriscos\\*\\* así.',
    solution_ca: 'Per fer negreta usa \\*\\*asteriscs\\*\\* així.',
    points: 100,
    tags: ['escape', 'special_chars'],
  },
  {
    id: 'ch11-ex4',
    chapterId: 'ch11',
    number: 4,
    type: 'visual_to_markdown',
    difficulty: 'challenge',
    title_ca: 'Document avançat complet',
    title_es: 'Documento avanzado completo',
    instruction_ca: 'Reprodueix exactament aquest document que utilitza característiques avançades.',
    instruction_es: 'Reproduce exactamente este documento que utiliza características avanzadas.',
    expectedMarkdown: '# Planificación del proyecto\n\n## Estado actual\n\n> **Nota:** Este proyecto usa características de GFM.\n\n### Tareas pendientes\n\n- [x] Diseño de la base de datos\n- [x] Configuración del entorno\n- [ ] Desarrollo del backend\n- [ ] Desarrollo del frontend\n- [ ] Pruebas y despliegue\n\n### Cambios de precio\n\nEl presupuesto inicial era ~~5.000€~~, ahora es **7.500€**.\n\n---\n\n### Notas técnicas\n\nUsa el comando `git status` para ver el estado.\n\n```bash\ngit add .\ngit commit -m "feat: actualización del proyecto"\ngit push origin main\n```',
    hints_ca: [
      'El document usa checkboxes (GFM), text ratllat (GFM), codi inline i bloc de codi.',
      'Observa que hi ha tasques completades ([x]) i pendents ([ ]).',
      'El bloc de codi és bash.',
    ],
    hints_es: [
      'El documento usa checkboxes (GFM), texto tachado (GFM), código inline y bloque de código.',
      'Observa que hay tareas completadas ([x]) y pendientes ([ ]).',
      'El bloque de código es bash.',
    ],
    solution: '# Planificación del proyecto\n\n## Estado actual\n\n> **Nota:** Este proyecto usa características de GFM.\n\n### Tareas pendientes\n\n- [x] Diseño de la base de datos\n- [x] Configuración del entorno\n- [ ] Desarrollo del backend\n- [ ] Desarrollo del frontend\n- [ ] Pruebas y despliegue\n\n### Cambios de precio\n\nEl presupuesto inicial era ~~5.000€~~, ahora es **7.500€**.\n\n---\n\n### Notas técnicas\n\nUsa el comando `git status` para ver el estado.\n\n```bash\ngit add .\ngit commit -m "feat: actualización del proyecto"\ngit push origin main\n```',
    solution_ca: '# Planificación del proyecto\n\n## Estado actual\n\n> **Nota:** Este proyecto usa características de GFM.\n\n### Tareas pendientes\n\n- [x] Diseño de la base de datos\n- [x] Configuración del entorno\n- [ ] Desarrollo del backend\n- [ ] Desarrollo del frontend\n- [ ] Pruebas y despliegue\n\n### Cambios de precio\n\nEl presupuesto inicial era ~~5.000€~~, ahora es **7.500€**.\n\n---\n\n### Notas técnicas\n\nUsa el comando `git status` para ver el estado.\n\n```bash\ngit add .\ngit commit -m "feat: actualización del proyecto"\ngit push origin main\n```',
    points: 100,
    tags: ['checkbox', 'strikethrough', 'code', 'blockquote', 'challenge'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 12 — Projecte final / Proyecto final
// ─────────────────────────────────────────────────────────────────────────────

const ch12: Exercise[] = [
  {
    id: 'ch12-ex1',
    chapterId: 'ch12',
    number: 1,
    type: 'challenge',
    difficulty: 'challenge',
    title_ca: 'README del projecte',
    title_es: 'README del proyecto',
    instruction_ca: 'Crea la pàgina de presentació d\'un projecte de software. Reprodueix exactament el document que veus.',
    instruction_es: 'Crea la página de presentación de un proyecto de software. Reproduce exactamente el documento que ves.',
    expectedMarkdown: '# WeatherApp 🌤️\n\n> Una aplicación web para consultar el tiempo en tiempo real.\n\n---\n\n## Características\n\n- 🌍 Cobertura mundial\n- 📱 Diseño responsive\n- ⚡ Actualizaciones en tiempo real\n- 🌙 Modo oscuro\n\n---\n\n## Tecnologías\n\n| Tecnología | Versión | Uso |\n|---|---|---|\n| React | 18.x | Frontend |\n| Node.js | 20.x | Backend |\n| OpenWeather API | v3.0 | Datos meteorológicos |\n\n---\n\n## Instalación\n\n```bash\ngit clone https://github.com/user/weatherapp\ncd weatherapp\nnpm install\nnpm run dev\n```\n\n---\n\n## Tareas pendientes\n\n- [x] Diseño inicial\n- [x] Integración con API\n- [ ] Tests automatizados\n- [ ] Despliegue en producción\n\n---\n\n## Recursos\n\n- [OpenWeather API](https://openweathermap.org/api)\n- [Documentación de React](https://react.dev)\n\n> *Proyecto desarrollado como práctica de Markdown.* 🚀',
    hints_ca: [
      'El document usa TOTS els elements del curs: títols, cita, separadors, llista, taula, codi, checkboxes i enllaços.',
      'Segueix l\'ordre: Títol → Cita → --- → Secció → --- → Secció...',
      'La taula té tres columnes. El bloc de codi és bash.',
    ],
    hints_es: [
      'El documento usa TODOS los elementos del curso: títulos, cita, separadores, lista, tabla, código, checkboxes y enlaces.',
      'Sigue el orden: Título → Cita → --- → Sección → --- → Sección...',
      'La tabla tiene tres columnas. El bloque de código es bash.',
    ],
    solution: '# WeatherApp 🌤️\n\n> Una aplicación web para consultar el tiempo en tiempo real.\n\n---\n\n## Características\n\n- 🌍 Cobertura mundial\n- 📱 Diseño responsive\n- ⚡ Actualizaciones en tiempo real\n- 🌙 Modo oscuro\n\n---\n\n## Tecnologías\n\n| Tecnología | Versión | Uso |\n|---|---|---|\n| React | 18.x | Frontend |\n| Node.js | 20.x | Backend |\n| OpenWeather API | v3.0 | Datos meteorológicos |\n\n---\n\n## Instalación\n\n```bash\ngit clone https://github.com/user/weatherapp\ncd weatherapp\nnpm install\nnpm run dev\n```\n\n---\n\n## Tareas pendientes\n\n- [x] Diseño inicial\n- [x] Integración con API\n- [ ] Tests automatizados\n- [ ] Despliegue en producción\n\n---\n\n## Recursos\n\n- [OpenWeather API](https://openweathermap.org/api)\n- [Documentación de React](https://react.dev)\n\n> *Proyecto desarrollado como práctica de Markdown.* 🚀',
    solution_ca: '# WeatherApp 🌤️\n\n> Una aplicación web para consultar el tiempo en tiempo real.\n\n---\n\n## Características\n\n- 🌍 Cobertura mundial\n- 📱 Diseño responsive\n- ⚡ Actualizaciones en tiempo real\n- 🌙 Modo oscuro\n\n---\n\n## Tecnologías\n\n| Tecnología | Versión | Uso |\n|---|---|---|\n| React | 18.x | Frontend |\n| Node.js | 20.x | Backend |\n| OpenWeather API | v3.0 | Datos meteorológicos |\n\n---\n\n## Instalación\n\n```bash\ngit clone https://github.com/user/weatherapp\ncd weatherapp\nnpm install\nnpm run dev\n```\n\n---\n\n## Tareas pendientes\n\n- [x] Diseño inicial\n- [x] Integración con API\n- [ ] Tests automatizados\n- [ ] Despliegue en producción\n\n---\n\n## Recursos\n\n- [OpenWeather API](https://openweathermap.org/api)\n- [Documentación de React](https://react.dev)\n\n> *Proyecto desarrollado como práctica de Markdown.* 🚀',
    points: 100,
    tags: ['challenge', 'final_project', 'all_elements'],
  },
  {
    id: 'ch12-ex2',
    chapterId: 'ch12',
    number: 2,
    type: 'challenge',
    difficulty: 'challenge',
    title_ca: 'Currículum en Markdown',
    title_es: 'Currículum en Markdown',
    instruction_ca: 'Crea un currículum complet en Markdown. Reprodueix exactament el document que veus.',
    instruction_es: 'Crea un currículum completo en Markdown. Reproduce exactamente el documento que ves.',
    expectedMarkdown: '# María García López\n\n**Desarrolladora Web Junior**\n\n📧 maria@example.com | 🔗 [LinkedIn](https://linkedin.com/in/maria) | 💻 [GitHub](https://github.com/maria)\n\n---\n\n## Sobre mí\n\nDesarrolladora apasionada por crear experiencias web **intuitivas** y *accesibles*. En constante aprendizaje.\n\n---\n\n## Experiencia\n\n### Prácticas — TechCorp (2024)\n\n- Desarrollo de componentes React\n- Integración con APIs REST\n- Revisión de código con Git\n\n---\n\n## Educación\n\n| Título | Centro | Año |\n|---|---|---|\n| Grado en DAW | IES Tecnología | 2024 |\n| Curso JavaScript | Udemy | 2023 |\n\n---\n\n## Habilidades técnicas\n\n- [x] HTML / CSS\n- [x] JavaScript\n- [x] React\n- [ ] TypeScript (aprendiendo)\n- [ ] Node.js (aprendiendo)\n\n---\n\n> *Disponible para incorporación inmediata.*',
    hints_ca: [
      'El document inclou totes les seccions separades per ---.',
      'Hi ha una taula d\'educació, checkboxes d\'habilitats i diversos estils de text.',
    ],
    hints_es: [
      'El documento incluye todas las secciones separadas por ---.',
      'Hay una tabla de educación, checkboxes de habilidades y varios estilos de texto.',
    ],
    solution: '# María García López\n\n**Desarrolladora Web Junior**\n\n📧 maria@example.com | 🔗 [LinkedIn](https://linkedin.com/in/maria) | 💻 [GitHub](https://github.com/maria)\n\n---\n\n## Sobre mí\n\nDesarrolladora apasionada por crear experiencias web **intuitivas** y *accesibles*. En constante aprendizaje.\n\n---\n\n## Experiencia\n\n### Prácticas — TechCorp (2024)\n\n- Desarrollo de componentes React\n- Integración con APIs REST\n- Revisión de código con Git\n\n---\n\n## Educación\n\n| Título | Centro | Año |\n|---|---|---|\n| Grado en DAW | IES Tecnología | 2024 |\n| Curso JavaScript | Udemy | 2023 |\n\n---\n\n## Habilidades técnicas\n\n- [x] HTML / CSS\n- [x] JavaScript\n- [x] React\n- [ ] TypeScript (aprendiendo)\n- [ ] Node.js (aprendiendo)\n\n---\n\n> *Disponible para incorporación inmediata.*',
    solution_ca: '# María García López\n\n**Desarrolladora Web Junior**\n\n📧 maria@example.com | 🔗 [LinkedIn](https://linkedin.com/in/maria) | 💻 [GitHub](https://github.com/maria)\n\n---\n\n## Sobre mí\n\nDesarrolladora apasionada por crear experiencias web **intuitivas** y *accesibles*. En constante aprendizaje.\n\n---\n\n## Experiencia\n\n### Prácticas — TechCorp (2024)\n\n- Desarrollo de componentes React\n- Integración con APIs REST\n- Revisión de código con Git\n\n---\n\n## Educación\n\n| Título | Centro | Año |\n|---|---|---|\n| Grado en DAW | IES Tecnología | 2024 |\n| Curso JavaScript | Udemy | 2023 |\n\n---\n\n## Habilidades técnicas\n\n- [x] HTML / CSS\n- [x] JavaScript\n- [x] React\n- [ ] TypeScript (aprendiendo)\n- [ ] Node.js (aprendiendo)\n\n---\n\n> *Disponible para incorporación inmediata.*',
    points: 100,
    tags: ['challenge', 'final_project', 'all_elements'],
  },
  {
    id: 'ch12-ex3',
    chapterId: 'ch12',
    number: 3,
    type: 'challenge',
    difficulty: 'challenge',
    title_ca: 'Pàgina de documentació lliure',
    title_es: 'Página de documentación libre',
    instruction_ca: 'Crea una pàgina de documentació per a una eina o tecnologia que coneguis. Ha d\'incloure almenys: un títol H1, subtítols H2, un paràgraf introductori, una llista, una taula, un bloc de codi i un separador. No hi ha un resultat esperat: s\'avaluarà que incloguis tots els elements.',
    instruction_es: 'Crea una página de documentación para una herramienta o tecnología que conozcas. Debe incluir al menos: un título H1, subtítulos H2, un párrafo introductorio, una lista, una tabla, un bloque de código y un separador. No hay un resultado esperado: se evaluará que incluyas todos los elementos.',
    expectedMarkdown: '# Documentación\n\n## Introducción\n\nEsto es un ejemplo de documentación.\n\n---\n\n## Características\n\n- Característica 1\n- Característica 2\n\n## Tabla de versiones\n\n| Versión | Fecha |\n|---|---|\n| 1.0 | 2024 |\n\n## Ejemplo de uso\n\n```bash\nnpm install ejemplo\n```',
    hints_ca: [
      'Ha d\'incloure: H1, H2, paràgraf, llista, taula, bloc de codi i ---.',
      'Tria una tecnologia que coneguis: HTML, CSS, Git, Python...',
    ],
    hints_es: [
      'Debe incluir: H1, H2, párrafo, lista, tabla, bloque de código y ---.',
      'Elige una tecnología que conozcas: HTML, CSS, Git, Python...',
    ],
    solution: '# Documentación\n\n## Introducción\n\nEsto es un ejemplo de documentación.\n\n---\n\n## Características\n\n- Característica 1\n- Característica 2\n\n## Tabla de versiones\n\n| Versión | Fecha |\n|---|---|\n| 1.0 | 2024 |\n\n## Ejemplo de uso\n\n```bash\nnpm install ejemplo\n```',
    solution_ca: '# Documentació\n\n## Introducció\n\nAixò és un exemple de documentació.\n\n---\n\n## Característiques\n\n- Característica 1\n- Característica 2\n\n## Taula de versions\n\n| Versió | Data |\n|---|---|\n| 1.0 | 2024 |\n\n## Exemple d\'ús\n\n```bash\nnpm install exemple\n```',
    points: 100,
    tags: ['challenge', 'final_project', 'free_form'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────────────────────────────────────

export const ALL_EXERCISES: Exercise[] = [
  ...ch1, ...ch2, ...ch3, ...ch4, ...ch5, ...ch6,
  ...ch7, ...ch8, ...ch9, ...ch10, ...ch11, ...ch12,
];

export function getExercisesByChapter(chapterId: string): Exercise[] {
  return ALL_EXERCISES.filter((e) => e.chapterId === chapterId);
}

export function getExercise(id: string): Exercise | undefined {
  return ALL_EXERCISES.find((e) => e.id === id);
}

export function getNextExercise(currentId: string): Exercise | undefined {
  const idx = ALL_EXERCISES.findIndex((e) => e.id === currentId);
  return idx >= 0 && idx < ALL_EXERCISES.length - 1 ? ALL_EXERCISES[idx + 1] : undefined;
}

export function getPrevExercise(currentId: string): Exercise | undefined {
  const idx = ALL_EXERCISES.findIndex((e) => e.id === currentId);
  return idx > 0 ? ALL_EXERCISES[idx - 1] : undefined;
}
