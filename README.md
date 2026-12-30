# Mario Ubilla, portfolio

Personal portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4 and React Router.

## Getting started

```bash
yarn install
cp .env.example .env   # fill in the EmailJS keys for the contact form
yarn dev
```

| Script        | What it does                      |
| ------------- | --------------------------------- |
| `yarn dev`    | Start the dev server              |
| `yarn build`  | Type-check and build to `dist/`   |
| `yarn lint`   | Run ESLint                        |
| `yarn preview`| Serve the production build        |

## Structure

```
src/
  components/        shared UI (Section, SectionHeading, SocialLinks...)
    layout/          RootLayout, Header, Footer
    ui/              shadcn/ui primitives
  context/           active section state for the navbar
  data/              profile, tools and projects (edit content here)
  features/          one folder per page section (home, about, projects, contact)
  hooks/             reusable hooks
  services/          external calls (EmailJS)
  routes/            router definition
```

To add a project, add its images under `src/assets/image/` and a new entry in `src/data/projects.ts`.
Technologies come from `src/data/tools.ts`, so a logo is defined once and reused everywhere.
