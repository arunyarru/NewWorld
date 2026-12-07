# A Little Universe — Just for You

A responsive, single page romantic gift experience built with React, TypeScript, Vite, Framer Motion, and Lucide React.

## Personalize it

Open [`src/content.ts`](./src/content.ts). It is the only file you need to edit for the recipient and sender names, introductory copy, reasons, letters, memories, dates, photos, and final message. The sender is already set to Arun.

- Change `recipient: 'you'` to her name if you want the experience to address her directly. Change `sender: 'Arun'` for a different sign-off.
- Rewrite the reason and letter text with your own details.
- Personalize the sample memory titles, dates, and descriptions whenever you like.
- To add a memory photo, set its `image` field to a local path such as `/photos/our-day.jpg`, then put the image in `public/photos/our-day.jpg`. Leave it as an empty string to show the designed fallback.
- The background music toggle is off by default. It plays a quiet synthesized ambient chord and needs no audio file.

The experience saves the furthest unlocked section in browser local storage. Use **Replay our universe** or the top-left title to restart and clear saved progress.

## Run locally or in Replit

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

In Replit, import this project, use `npm run dev` as the Run command, and open the Webview. Vite listens on `0.0.0.0` so the preview can access it.

## Publish

For a static deployment, run `npm run build`; the deployable site is generated in `dist/`. Connect the project to a static host such as Replit Deployments, Vercel, or Netlify and configure the build command as `npm run build` and the output directory as `dist`. The host will provide the public URL after deployment.
