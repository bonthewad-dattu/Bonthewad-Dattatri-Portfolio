# Bonthewad Dattatri — Portfolio

A responsive personal portfolio built with React and Vite. The code is split into small components and readable CSS files so it is easy to update.

## 1. Run the project locally

Install Node.js, then open this folder in VS Code.

Open the VS Code terminal and run:

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

## 2. Files to update

- `public/images/profile.jpg` — your profile photograph.
- `public/resume.pdf` — your latest resume PDF.
- `src/data.js` — project details, repository links, demo links, and skill logos.
- `src/App.jsx` — introduction, education, contact information, and page sections.
- `src/styles/App.css` — layout, colors, spacing, and responsive styles.

## 3. Before publishing

1. Check each GitHub and demo link.
2. Replace any project cover image with a real screenshot from that project if available.
3. Confirm the course title and dates in the education timeline.
4. The contact form currently opens the visitor's email application using `mailto`. To receive messages through a web form, connect Formspree, EmailJS, or Netlify Forms.
5. The GitHub cards and contribution calendar load from external services and need an internet connection.

## 4. Build for deployment

```bash
npm run build
```

The production website is generated in the `dist` folder.

## 5. Deploy to Vercel

1. Push this project to a public GitHub repository.
2. Sign in to Vercel and import the repository.
3. Keep the framework preset as Vite.
4. Deploy.
5. In Vercel project settings, set a professional domain such as `bonthewad-dattatri-portfolio.vercel.app` if it is available.

## Notes

- The project cards use the links and stack information supplied in the resume and previous project details.
- PG Finder does not have a confirmed live deployment link in the supplied information, so its second link currently points to its GitHub repository.
- The Hey Stranger stack is based on the project details previously supplied.
- The profile photo and resume are included in `public`.
