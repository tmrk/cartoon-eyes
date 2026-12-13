import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { transformWithOxc } from 'vite';
import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import * as CartoonEyes from '../src/components/src/CartoonEyes';
import recipeSource from '../src/examples/recipes.jsx?raw';
import { snippets } from '../src/examples/snippets';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const recipeNames = [...recipeSource.matchAll(/^export function (\w+)/gm)].map((m) => m[1]);

describe('example gallery snippets', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', vi.fn().mockImplementation((query) => ({
      matches: false, media: query,
      addEventListener: vi.fn(), removeEventListener: vi.fn(),
    })));
  });

  it('has a snippet for every recipe', () => {
    expect(recipeNames.length).toBeGreaterThan(0);
    expect(Object.keys(snippets).sort()).toEqual([...recipeNames].sort());
  });

  it('imports from the package, with a client directive and only what it uses', () => {
    for (const code of Object.values(snippets)) {
      expect(code.startsWith("'use client';\n")).toBe(true);
      expect(code).toContain("from 'cartoon-eyes'");
      expect(code).not.toMatch(/from '\.\.?\//);
      expect(code).not.toContain('export default');
    }
    expect(snippets.CursorMascot).toContain('const clamp');
    expect(snippets.AssistantAvatar).not.toContain('clamp');
    for (const code of Object.values(snippets)) {
      expect(code).toContain('function useMotionAllowed');
      expect(code).toContain('const eyeStyle');
      expect(code).toContain("import { useEffect, useState } from 'react';");
      expect(code).toContain("import { EyePair } from 'cartoon-eyes';");
    }
  });

  // compile each snippet as a consumer would, with 'cartoon-eyes' resolving to
  // the real component: an undefined helper or a missing import throws here
  it.each(recipeNames)('%s compiles and renders on its own', async (name) => {
    const { code } = await transformWithOxc(snippets[name], name + '.jsx', {
      lang: 'jsx', jsx: { runtime: 'automatic' },
    });
    const modules = { react: React, 'react/jsx-runtime': jsxRuntime, 'cartoon-eyes': CartoonEyes };
    const body = code
      .replace(/^import\s+\{([^}]*)\}\s+from\s+['"]([^'"]+)['"];?$/gm, (_, names, from) =>
        'const {' + names.replace(/\bas\b/g, ':') + '} = modules[' + JSON.stringify(from) + '];')
      .replace(/^export function /gm, 'function ');
    const exported = new Function('modules', body + '\nreturn ' + name + ';')(modules);
    const { container } = render(React.createElement(exported));
    expect(container.querySelector('svg.cartoon-eye')).not.toBeNull();
  });
});

describe('published documentation', () => {
  const declarations = read('../src/components/src/CartoonEyes.d.ts');
  const props = [...new Set([...declarations.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]))];

  it('lists every prop of the type declarations in llms-full.txt', () => {
    const full = read('../public/llms-full.txt');
    expect(props.length).toBeGreaterThan(50);
    expect(props.filter((prop) => !full.includes('`' + prop + '`'))).toEqual([]);
  });

  it('keeps llms.txt in the llms.txt format: H1, summary quote, link sections', () => {
    const lines = read('../public/llms.txt').split('\n');
    expect(lines[0]).toMatch(/^# \S/);
    expect(lines[2]).toMatch(/^> \S/);
    expect(lines.filter((line) => /^## /.test(line)).length).toBeGreaterThan(0);
    expect(lines.filter((line) => /^- \[[^\]]+\]\(https:\/\/[^)]+\)/.test(line)).length).toBeGreaterThan(3);
  });

  it('points the shadcn registry at the package it is published with', () => {
    const { version } = JSON.parse(read('../src/components/package.json'));
    const item = JSON.parse(read('../public/r/cartoon-eyes.json'));
    const index = JSON.parse(read('../public/r/registry.json'));
    expect(item.dependencies).toEqual(['cartoon-eyes@^' + version]);
    expect(index.items.map((entry) => entry.name)).toEqual([item.name]);
    // the wrapper only re-exports names that the package really has
    const [file] = item.files;
    for (const exported of file.content.matchAll(/export (?:type )?\{([^}]*)\}/g)) {
      for (const name of exported[1].split(',').map((n) => n.trim())) {
        expect(declarations).toMatch(new RegExp('export (?:interface|declare const) ' + name + '\\b'));
      }
    }
  });
});
