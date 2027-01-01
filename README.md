# A Little Light for 2027

A responsive, mobile-first New Year greeting for Visalakshi, built with React, TypeScript, Vite, Framer Motion, and Lucide React. It offers a soft landing after a tough 2026, small wishes for the year ahead, notes from Arun, and a friendship timeline.

## Personalize it

Open [`src/content.ts`](./src/content.ts). It is the only file you need to edit for the sender and recipient names, year, introductory message, wishes, notes, friendship moments, photos, and final greeting. The sender is Arun, the recipient is Visalakshi, and the year is set to 2027.

- Change `recipient`, `sender`, and `year` to personalize the card.
- Rewrite the wishes, notes, and friendship moments with your own details.
- To add a memory photo, set its `image` field to a local path such as `/photos/our-day.jpg`, then put the image in `public/photos/our-day.jpg`. Leave it as an empty string to show the designed fallback.
- The background music toggle is off by default. It plays a quiet synthesized ambient chord and needs no audio file.

The experience saves the furthest unlocked section in browser local storage. Use **Replay your birthday magic** or the top-left title to restart and clear saved progress.

## Run locally or in Replit

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

In Replit, import this project, use `npm run dev` as the Run command, and open the Webview. Vite listens on `0.0.0.0` so the preview can access it.

## Publish

For a static deployment, run `npm run build`; the deployable site is generated in `dist/`. Connect the project to a static host such as Replit Deployments, Vercel, or Netlify and configure the build command as `npm run build` and the output directory as `dist`. The host will provide the public URL after deployment.
