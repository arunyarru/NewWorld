# Birthday Owl Post — Happy 19th

A responsive, single page 19th birthday greeting for Hastee, Arun’s honorary little sister, built with React, TypeScript, Vite, Framer Motion, and Lucide React. Its enchanted-library and wizard-school atmosphere nods to her love of Harry Potter through original CSS art and copy.

## Personalize it

Open [`src/content.ts`](./src/content.ts). It is the only file you need to edit for the sender, recipient name, birthday age, introductory copy, reasons, letters, story moments, photos, and final wish. The sender is Arun, the recipient is Hastee, and the birthday is set to 19.

- Change the recipient name or age if you want to personalize those details further. Change `sender: 'Arun'` for a different sign-off.
- Rewrite the reason and letter text with your own details.
- Personalize the sample memory titles, dates, and descriptions whenever you like.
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
