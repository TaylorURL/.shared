# Shared

Elements that more than one TaylorURL site uses, as React components in one package, `@taylorurl/shared`. Each element has its own import path, so a site loads only what it uses.

- Read `SplitRail.md` before changing or placing the "Built by TaylorURL" footer bar.

## Using it on a site

- Install it pinned to a tag: `npm install github:TaylorURL/.shared#v<version>`. Move a site's pin only on purpose; a site picks up a change only then.
- Import an element from its own path: `import SplitRail from '@taylorurl/shared/split-rail'`. The package has no root import.
- Server rendering through Vite needs `@taylorurl/shared` in `ssr.noExternal`.
- Sites pinned to `v2026.36.0` or older install the footer bar as `@taylorurl/split-rail` from `github:TaylorURL/split-rail`, which GitHub redirects here. Never create another TaylorURL repo named `split-rail`, or those installs break. To move such a site, swap the dependency and change its imports to the path above.

## Adding an element

1. Put the component in `src/components/<domain>/<Element>.js`, with the element as its default export. The domain is plural and says where the element sits on a page, like `footers/`.
2. Add its path to `exports` in package.json, in kebab-case: `"./<element>": "./src/components/<domain>/<Element>.js"`. A site cannot import a file that is not listed.
3. Put its rules in `.agents/<Element>.md` and add a line for it at the top of this file.

## Rules for every element

- Add one only when two or more sites need the same thing. Anything one client owns stays in that client's repo: names, copy, colors, prices.
- Write it with `createElement`, not JSX, so it runs untranspiled in Vite, Create React App and Next.js. The only peer dependency is React 17 or later.
- Ship its styles in a `<style>` element scoped to a data attribute the element owns. Add no CSS import.
- Take colors from the page through `currentColor` or a `--tu-` CSS variable, so one element fits every client's brand.
- Never import one element from another. A site that uses one must not load the rest.
- `__tests__/` folders and `.agents/` are left out of the package by `files` in package.json; keep them out.

## Commands

```bash
npm install
npm test
npm run lint
npm run format:check
```

## Releasing

All elements share one version. A merge to `main` reaches no site until there is a new tag. Change `version` in package.json in the same pull request. After the squash merge, tag the merge commit and push the tag:

```bash
git fetch origin
git tag v<version> origin/main
git push origin v<version>
```

Then move the pin of each site that needs the change.
