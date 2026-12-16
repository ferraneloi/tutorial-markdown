import ca from '../i18n/ca.json';
import es from '../i18n/es.json';

export type Lang = 'ca' | 'es';

const translations: Record<Lang, typeof ca> = { ca, es };

export function getLang(): Lang {
  if (typeof window === 'undefined') return 'ca';
  const stored = localStorage.getItem('md_lang');
  if (stored === 'ca' || stored === 'es') return stored;
  return 'ca';
}

export function setLang(lang: Lang): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('md_lang', lang);
    document.documentElement.setAttribute('lang', lang);
    window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }
}

export function t(lang: Lang, key: string): string {
  const keys = key.split('.');
  let val: unknown = translations[lang];
  for (const k of keys) {
    if (val && typeof val === 'object' && k in (val as Record<string, unknown>)) {
      val = (val as Record<string, unknown>)[k];
    } else {
      // Fallback to Spanish
      val = translations['es'];
      for (const k2 of keys) {
        if (val && typeof val === 'object' && k2 in (val as Record<string, unknown>)) {
          val = (val as Record<string, unknown>)[k2];
        } else {
          return key;
        }
      }
      break;
    }
  }
  return typeof val === 'string' ? val : key;
}

export function getTranslations(lang: Lang) {
  return translations[lang];
}
