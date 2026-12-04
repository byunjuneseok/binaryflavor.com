// @ts-check
import { defineConfig } from 'astro/config';
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import { visit } from 'unist-util-visit';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

function headingLinks() {
  /** @param {import('hast').Root} tree */
  return (tree) => {
    visit(tree, 'element', node => {
      const { id } = node.properties;
      if (!/^h[2-6]$/.test(node.tagName) || !id) return;
      node.children.push({
        type: 'element',
        tagName: 'a',
        properties: {
          className: ['heading-link'],
          href: '#' + encodeURIComponent(id),
          ariaLabel: '이 절의 링크',
          ariaDescribedBy: [id],
          title: '이 절의 링크',
        },
        children: [],
      });
    });
  };
}

export default defineConfig({
  site: 'https://binaryflavor.com',
  publicDir: './static',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeHeadingIds, headingLinks],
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
