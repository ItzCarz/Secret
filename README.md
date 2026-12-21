# Secret

A small message website built with React, Vite, TypeScript, Tailwind CSS, and shadcn/ui.

## Start locally

Install Node.js and pnpm, then run:

```sh
pnpm install
pnpm dev
```

Open the local URL printed in the terminal.

## Make it yours

- Edit `src/content/message.ts` to change the note.
- Edit `src/App.tsx` to replace the starter layout with your design.
- Edit `src/index.css` for colors and theme variables.
- Add shadcn components with `pnpm dlx shadcn@latest add <component>`.

The message is included in the site's browser code. Avoid putting information in it that must stay private.

## Production build

```sh
pnpm build
```

The output is in `dist/`.
