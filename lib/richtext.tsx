import * as React from 'react';
import { RichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react';
import type { DefaultNodeTypes } from '@payloadcms/richtext-lexical';

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function nodeText(node: unknown): string {
  if (node && typeof node === 'object') {
    const n = node as { text?: string; children?: unknown[] };
    if (typeof n.text === 'string') return n.text;
    if (Array.isArray(n.children)) return n.children.map(nodeText).join('');
  }
  return '';
}

type LexicalHeadingNode = { type: string; tag?: string; children?: unknown[] };

export function extractHeadings(content: { root: { children: unknown[] } }): { id: string; title: string }[] {
  return (content.root.children as LexicalHeadingNode[])
    .filter((n) => n.type === 'heading' && n.tag === 'h2')
    .map((n) => {
      const title = nodeText(n).trim();
      return { id: slugify(title), title };
    });
}

const converters: JSXConvertersFunction<DefaultNodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  heading: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    const id = slugify(nodeText(node));
    if (node.tag === 'h2') {
      return (
        <h2 id={id} className="text-2xl sm:text-3xl font-bold tracking-tight text-ink pt-8 text-scroll-margin">
          {children}
        </h2>
      );
    }
    if (node.tag === 'h3') {
      return (
        <h3 id={id} className="text-xl font-bold text-ink pt-4">
          {children}
        </h3>
      );
    }
    const Tag = node.tag;
    return <Tag id={id}>{children}</Tag>;
  },
  paragraph: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    return <p className="leading-relaxed">{children}</p>;
  },
  list: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    const Tag = node.tag;
    return (
      <Tag className="space-y-2.5 my-4 pl-4 border-l border-accent/40 text-base text-ink-muted list-none">
        {children}
      </Tag>
    );
  },
});

export function Prose({ content, className }: { content: object; className?: string }) {
  return <RichText data={content as never} converters={converters} className={className} />;
}
