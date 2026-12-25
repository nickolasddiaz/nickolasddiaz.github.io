import { createHighlighterCore, type HighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

let highlighterPromise: Promise<HighlighterCore> | null = null;

export function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [import('@shikijs/themes/min-light'), import('@shikijs/themes/github-dark')],
      langs: [
        import('@shikijs/langs/typescript'),
        import('@shikijs/langs/javascript'),
        import('@shikijs/langs/html'),
        import('@shikijs/langs/python'),
        import('@shikijs/langs/css'),
        import('@shikijs/langs/xml'),
        import('@shikijs/langs/cpp'),
        import('@shikijs/langs/make'),
        import('@shikijs/langs/perl'),
        import('@shikijs/langs/racket'),
        import('@shikijs/langs/glsl'),
        import('@shikijs/langs/sql'),
        import('@shikijs/langs/asm'),
        import('@shikijs/langs/sh'),
        import('@shikijs/langs/matlab')
      ],
      engine: createJavaScriptRegexEngine()
    });
  }
  return highlighterPromise;
}

export async function highlightCode(code: string, lang: string) {
  const highlighter = await getHighlighter();

  const loadedLangs = highlighter.getLoadedLanguages();
  const safeLang = loadedLangs.includes(lang) ? lang : 'text';

  return highlighter.codeToHtml(code, {
    lang: safeLang,
    themes: {
      light: 'min-light',
      dark: 'github-dark'
    }
  });
}
