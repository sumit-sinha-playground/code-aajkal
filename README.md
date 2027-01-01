# Code Aajkal

A React recreation of the Code Aajkal blog homepage and its two available articles.
The original article paths are preserved:

- `/ui-design-and-data-structure.html`
- `/host-webapp-on-firebase.html`

## Run locally

```sh
npm install
npm run dev
```

## Build and publish to Firebase Hosting

```sh
npm run build
npx firebase-tools login
npx firebase-tools use --add
npx firebase-tools deploy --only hosting
```

After `use --add`, select the Firebase project where you want to publish. The
Hosting configuration serves the Vite build from `dist` and rewrites article
paths to the React app so the original URLs work on direct navigation.
