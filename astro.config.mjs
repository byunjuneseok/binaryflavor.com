// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://binaryflavor.com',
  publicDir: './static',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      theme: {
        name: 'binaryflavor',
        type: 'light',
        colors: {
          'editor.background': 'var(--color-inset)',
          'editor.foreground': 'var(--color-ink)',
        },
        tokenColors: [
          { scope: ['keyword', 'storage'], settings: { foreground: 'var(--color-syntax-keyword)' } },
          { scope: ['constant', 'string', 'support.type'], settings: { foreground: 'var(--color-syntax-value)' } },
          { scope: ['comment'], settings: { foreground: 'var(--color-secondary)' } },
        ],
      },
    },
  },
});
