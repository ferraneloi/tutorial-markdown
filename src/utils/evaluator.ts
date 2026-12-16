import { marked } from 'marked';

export type EvalResult = 'correct' | 'almost' | 'incorrect';

export interface EvalFeedback {
  result: EvalResult;
  score: number; // 0-100 based on matching
  missingElements: string[];
  extraElements: string[];
  wrongContent: string[];
  details: string[];
}

interface ParsedDoc {
  headings: Array<{ level: number; text: string }>;
  paragraphs: string[];
  boldTexts: string[];
  italicTexts: string[];
  links: Array<{ text: string; href: string }>;
  images: Array<{ alt: string; src: string }>;
  codeBlocks: Array<{ lang: string; code: string }>;
  inlineCodes: string[];
  blockquotes: string[];
  listItems: string[];
  orderedListItems: string[];
  tables: number; // count
  horizontalRules: number;
  checkboxes: Array<{ checked: boolean; text: string }>;
  strikethroughs: string[];
}

function htmlToDoc(html: string): ParsedDoc {
  // Use DOMParser in browser, or simple regex parsing
  const doc: ParsedDoc = {
    headings: [],
    paragraphs: [],
    boldTexts: [],
    italicTexts: [],
    links: [],
    images: [],
    codeBlocks: [],
    inlineCodes: [],
    blockquotes: [],
    listItems: [],
    orderedListItems: [],
    tables: 0,
    horizontalRules: 0,
    checkboxes: [],
    strikethroughs: [],
  };

  if (typeof window !== 'undefined' && window.DOMParser) {
    const parser = new DOMParser();
    const domDoc = parser.parseFromString(html, 'text/html');
    const body = domDoc.body;

    // Headings
    for (let i = 1; i <= 6; i++) {
      body.querySelectorAll(`h${i}`).forEach((el) => {
        doc.headings.push({ level: i, text: el.textContent?.trim() ?? '' });
      });
    }

    // Paragraphs (exclude those inside blockquotes)
    body.querySelectorAll('p').forEach((el) => {
      if (!el.closest('blockquote')) {
        doc.paragraphs.push(el.textContent?.trim() ?? '');
      }
    });

    // Bold
    body.querySelectorAll('strong').forEach((el) => {
      doc.boldTexts.push(el.textContent?.trim() ?? '');
    });

    // Italic
    body.querySelectorAll('em').forEach((el) => {
      doc.italicTexts.push(el.textContent?.trim() ?? '');
    });

    // Links
    body.querySelectorAll('a').forEach((el) => {
      doc.links.push({
        text: el.textContent?.trim() ?? '',
        href: el.getAttribute('href') ?? '',
      });
    });

    // Images
    body.querySelectorAll('img').forEach((el) => {
      doc.images.push({
        alt: el.getAttribute('alt') ?? '',
        src: el.getAttribute('src') ?? '',
      });
    });

    // Code blocks
    body.querySelectorAll('pre code').forEach((el) => {
      const lang = (el.className.match(/language-(\S+)/) ?? [])[1] ?? '';
      doc.codeBlocks.push({ lang, code: el.textContent?.trim() ?? '' });
    });

    // Inline code (exclude those inside pre)
    body.querySelectorAll('code').forEach((el) => {
      if (!el.closest('pre')) {
        doc.inlineCodes.push(el.textContent?.trim() ?? '');
      }
    });

    // Blockquotes
    body.querySelectorAll('blockquote').forEach((el) => {
      doc.blockquotes.push(el.textContent?.trim() ?? '');
    });

    // Unordered list items
    body.querySelectorAll('ul > li').forEach((el) => {
      const checkbox = el.querySelector('input[type="checkbox"]');
      if (checkbox) {
        doc.checkboxes.push({
          checked: (checkbox as HTMLInputElement).checked,
          text: el.textContent?.trim().replace(/^\[[ x]\]\s*/, '') ?? '',
        });
      } else {
        doc.listItems.push(el.textContent?.trim() ?? '');
      }
    });

    // Ordered list items
    body.querySelectorAll('ol > li').forEach((el) => {
      doc.orderedListItems.push(el.textContent?.trim() ?? '');
    });

    // Tables
    doc.tables = body.querySelectorAll('table').length;

    // Horizontal rules
    doc.horizontalRules = body.querySelectorAll('hr').length;

    // Strikethrough
    body.querySelectorAll('del, s').forEach((el) => {
      doc.strikethroughs.push(el.textContent?.trim() ?? '');
    });
  }

  return doc;
}

function normalize(str: string): string {
  return str.toLowerCase().trim().replace(/\s+/g, ' ');
}

function arraysOverlap(a: string[], b: string[]): boolean {
  const normA = a.map(normalize);
  const normB = b.map(normalize);
  return normA.some((x) => normB.includes(x));
}

const feedbackMessages = {
  ca: {
    heading: (level: number, text: string) => `Encapçalament H${level}: "${text}"`,
    bold: (text: string) => `Negreta: "${text}"`,
    italic: (text: string) => `Cursiva: "${text}"`,
    link: (text: string, href: string) => `Enllaç: "[${text}](${href})"`,
    images: 'Imatge(s)',
    codeBlocks: 'Bloc(s) de codi',
    inlineCode: 'Codi inline',
    blockquotes: 'Cita(es)',
    listItems: (studentCount: number, expectedCount: number) =>
      `Elements de llista (en tens ${studentCount}, se n'esperen ${expectedCount})`,
    orderedList: 'Llista ordenada',
    table: 'Taula',
    hr: 'Línia horitzontal (---)',
    checkboxes: 'Casella(es) de selecció de tasca',
    strikethrough: 'Text ratllat',
    plainText: (text: string) => `Text literal: "${text}"`,
    tableSyntax: 'Cada fila de la taula ha de començar i acabar amb |',
  },
  es: {
    heading: (level: number, text: string) => `Encabezado H${level}: "${text}"`,
    bold: (text: string) => `Negrita: "${text}"`,
    italic: (text: string) => `Cursiva: "${text}"`,
    link: (text: string, href: string) => `Enlace: "[${text}](${href})"`,
    images: 'Imagen(es)',
    codeBlocks: 'Bloque(s) de código',
    inlineCode: 'Código inline',
    blockquotes: 'Cita(s)',
    listItems: (studentCount: number, expectedCount: number) =>
      `Elementos de lista (tienes ${studentCount}, se esperan ${expectedCount})`,
    orderedList: 'Lista ordenada',
    table: 'Tabla',
    hr: 'Línea horizontal (---)',
    checkboxes: 'Checkbox(es) de tarea',
    strikethrough: 'Texto tachado',
    plainText: (text: string) => `Texto literal: "${text}"`,
    tableSyntax: 'Cada fila de la tabla debe empezar y terminar con |',
  },
};

/**
 * Evaluate student Markdown against expected Markdown.
 * Returns structured feedback.
 */
export function evaluateMarkdown(
  studentMarkdown: string,
  expectedMarkdown: string,
  _exerciseType?: string,
  lang: 'ca' | 'es' = 'es'
): EvalFeedback {
  const feedback: EvalFeedback = {
    result: 'incorrect',
    score: 0,
    missingElements: [],
    extraElements: [],
    wrongContent: [],
    details: [],
  };

  if (!studentMarkdown.trim()) {
    feedback.details.push('empty');
    return feedback;
  }

  const msg = feedbackMessages[lang] || feedbackMessages.es;

  const expectedHtml = marked.parse(expectedMarkdown) as string;
  const studentHtml = marked.parse(studentMarkdown) as string;

  const expected = htmlToDoc(expectedHtml);
  const student = htmlToDoc(studentHtml);

  let totalChecks = 0;
  let passedChecks = 0;

  // --- Headings ---
  if (expected.headings.length > 0) {
    totalChecks++;
    const missingH = expected.headings.filter(
      (eh) =>
        !student.headings.some(
          (sh) => sh.level === eh.level && normalize(sh.text) === normalize(eh.text)
        )
    );
    if (missingH.length === 0) {
      passedChecks++;
    } else {
      missingH.forEach((h) => {
        feedback.missingElements.push(msg.heading(h.level, h.text));
      });
    }
  }

  // --- Bold texts ---
  if (expected.boldTexts.length > 0) {
    totalChecks++;
    const missingB = expected.boldTexts.filter(
      (bt) => !student.boldTexts.some((sb) => normalize(sb) === normalize(bt))
    );
    if (missingB.length === 0) {
      passedChecks++;
    } else {
      missingB.forEach((b) => feedback.missingElements.push(msg.bold(b)));
    }
  }

  // --- Italic texts ---
  if (expected.italicTexts.length > 0) {
    totalChecks++;
    const missingI = expected.italicTexts.filter(
      (it) => !student.italicTexts.some((si) => normalize(si) === normalize(it))
    );
    if (missingI.length === 0) {
      passedChecks++;
    } else {
      missingI.forEach((i) => feedback.missingElements.push(msg.italic(i)));
    }
  }

  // --- Links ---
  if (expected.links.length > 0) {
    totalChecks++;
    const missingL = expected.links.filter(
      (el) =>
        !student.links.some(
          (sl) => normalize(sl.text) === normalize(el.text) && sl.href === el.href
        )
    );
    if (missingL.length === 0) {
      passedChecks++;
    } else {
      missingL.forEach((l) => feedback.missingElements.push(msg.link(l.text, l.href)));
    }
  }

  // --- Images ---
  if (expected.images.length > 0) {
    totalChecks++;
    if (student.images.length >= expected.images.length) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.images);
    }
  }

  // --- Code blocks ---
  if (expected.codeBlocks.length > 0) {
    totalChecks++;
    const missingCB = expected.codeBlocks.filter(
      (ec) =>
        !student.codeBlocks.some(
          (sc) => normalize(sc.code) === normalize(ec.code)
        )
    );
    if (missingCB.length === 0) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.codeBlocks);
    }
  }

  // --- Inline code ---
  if (expected.inlineCodes.length > 0) {
    totalChecks++;
    if (arraysOverlap(student.inlineCodes, expected.inlineCodes)) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.inlineCode);
    }
  }

  // --- Blockquotes ---
  if (expected.blockquotes.length > 0) {
    totalChecks++;
    if (student.blockquotes.length >= expected.blockquotes.length) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.blockquotes);
    }
  }

  // --- Lists ---
  if (expected.listItems.length > 0) {
    totalChecks++;
    const ratio = student.listItems.length / expected.listItems.length;
    if (ratio >= 0.8) {
      passedChecks++;
    } else {
      feedback.missingElements.push(
        msg.listItems(student.listItems.length, expected.listItems.length)
      );
    }
  }

  if (expected.orderedListItems.length > 0) {
    totalChecks++;
    const ratio = student.orderedListItems.length / expected.orderedListItems.length;
    if (ratio >= 0.8) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.orderedList);
    }
  }

  // --- Tables ---
  if (expected.tables > 0) {
    totalChecks++;
    if (student.tables >= expected.tables) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.table);
    }
  }

  // --- Horizontal rules ---
  if (expected.horizontalRules > 0) {
    totalChecks++;
    if (student.horizontalRules >= expected.horizontalRules) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.hr);
    }
  }

  // --- Checkboxes ---
  if (expected.checkboxes.length > 0) {
    totalChecks++;
    if (student.checkboxes.length >= expected.checkboxes.length) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.checkboxes);
    }
  }

  // --- Strikethrough ---
  if (expected.strikethroughs.length > 0) {
    totalChecks++;
    if (student.strikethroughs.length >= expected.strikethroughs.length) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.strikethrough);
    }
  }

  // --- Table syntax (fix_errors): GFM renders some broken tables anyway,
  //     so the source itself must be checked.
  if (_exerciseType === 'fix_errors' && expected.tables > 0) {
    totalChecks++;
    const rows = studentMarkdown.split('\n').map((l) => l.trim()).filter((l) => l.includes('|'));
    if (rows.length > 0 && rows.every((l) => l.startsWith('|') && l.endsWith('|'))) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.tableSyntax);
    }
  }

  // --- Plain text only (e.g. escaping exercises): compare the literal text and
  //     make sure no formatting was produced.
  if (totalChecks === 0 && expected.paragraphs.length > 0) {
    totalChecks++;
    const expText = normalize(expected.paragraphs.join(' '));
    const stuText = normalize(student.paragraphs.join(' '));
    const noExtraFormatting =
      student.boldTexts.length === 0 && student.italicTexts.length === 0 && student.headings.length === 0;
    if (stuText === expText && noExtraFormatting) {
      passedChecks++;
    } else {
      feedback.missingElements.push(msg.plainText(expected.paragraphs.join(' ')));
    }
  }

  // Calculate score
  feedback.score = totalChecks > 0 ? Math.round((passedChecks / totalChecks) * 100) : 0;

  if (feedback.score === 100) {
    feedback.result = 'correct';
  } else if (feedback.score >= 60) {
    feedback.result = 'almost';
  } else {
    feedback.result = 'incorrect';
  }

  return feedback;
}

/**
 * Evaluate fix-errors type: student should produce valid HTML matching expected
 */
export function evaluateFixErrors(
  studentMarkdown: string,
  expectedMarkdown: string,
  lang: 'ca' | 'es' = 'es'
): EvalFeedback {
  return evaluateMarkdown(studentMarkdown, expectedMarkdown, 'fix_errors', lang);
}
