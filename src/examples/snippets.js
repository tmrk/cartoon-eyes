import recipeSource from './recipes.jsx?raw';

// The gallery copies each recipe straight out of recipes.jsx, so the code on
// the page is the code that runs in the demo. A snippet is the recipe, the
// helpers it uses (found by name, transitively) and only the imports those
// need, with the relative import of the component turned into the package.

const PACKAGE_IMPORTS = { '../components/src/CartoonEyes': 'cartoon-eyes' };

// top-level blocks are separated by blank lines; indented code never starts a
// block, so blank lines inside a function body do not split it
const splitBlocks = (source) => source.trim().split(/\n{2,}(?=[^\s})\]])/);

const importPattern = /^import\s+(?:(\w+)\s*,?\s*)?(?:\{([^}]*)\}\s*)?from\s+'([^']+)';?$/;
const declarationPattern = /^(?:\/\/.*\n)*(export\s+)?(?:function|const)\s+([\w$]+)/;

const uses = (code, name) => new RegExp('(?<![\\w$])' + name.replace(/\$/g, '\\$') + '(?![\\w$])').test(code);

export function buildSnippets(source) {
  const imports = [];
  const declarations = [];
  for (const block of splitBlocks(source)) {
    const imported = block.split('\n').map((line) => importPattern.exec(line));
    if (imported.every(Boolean)) {
      imported.forEach(([, defaultName, named = '', from]) => imports.push({
        defaultName,
        names: named.split(',').map((name) => name.trim()).filter(Boolean),
        from,
      }));
      continue;
    }
    const match = declarationPattern.exec(block);
    if (match) declarations.push({ name: match[2], exported: Boolean(match[1]), code: block });
  }

  const snippets = {};
  declarations.filter((d) => d.exported).forEach((recipe) => {
    // the helpers the recipe calls, and the helpers those call in turn
    const needed = new Set([recipe]);
    let grew = true;
    while (grew) {
      grew = false;
      declarations.forEach((d) => {
        if (!needed.has(d) && [...needed].some((n) => uses(n.code, d.name))) {
          needed.add(d);
          grew = true;
        }
      });
    }
    // helpers first, in source order, then the recipe; only the recipe is exported
    const body = declarations.filter((d) => needed.has(d) && d !== recipe).map((d) => d.code);
    body.push(recipe.code);
    const code = body.join('\n\n');

    const importLines = imports.map(({ defaultName, names, from }) => {
      const wanted = names.filter((name) => uses(code, name));
      const parts = [
        defaultName && uses(code, defaultName) ? defaultName : null,
        wanted.length ? '{ ' + wanted.join(', ') + ' }' : null,
      ].filter(Boolean);
      return parts.length ? 'import ' + parts.join(', ') + " from '" + (PACKAGE_IMPORTS[from] || from) + "';" : null;
    }).filter(Boolean);

    // the recipes use hooks and event handlers, so the Next.js App Router needs
    // them in a client component; elsewhere the directive does nothing
    snippets[recipe.name] = "'use client';\n\n" + importLines.join('\n') + '\n\n' + code + '\n';
  });
  return snippets;
}

export const snippets = buildSnippets(recipeSource);
