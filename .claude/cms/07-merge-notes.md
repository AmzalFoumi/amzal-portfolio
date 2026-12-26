# Notes for joining `feat/cms/payload` with `main`

_Written 2026-12-26, when the LSEG role, Technical Lead role and awards were added on
`feat/new-roles`. The CMS branch was started before that and knows nothing about them._

(`06-implementation-plan.md` exists only on the CMS branch.)

## Where Git will need help

- `src/components/shared/CvAtsDynamic.tsx` already conflicted before this work.
- Conflicts are also likely in `CvStyledDynamic.tsx`, `CvStyledStatic.tsx`, `profile.ts`,
  `projects.ts`, `voluntary.ts`, and the print rules in `globals.css`.

## What to do by hand

1. **Give every new role a `key`.** On the CMS branch each role needs a permanent ID, like a
   name tag. The LSEG and Technical Lead roles do not have one. The build fails until they do.
2. **Move the new CV sections, don't paste them.** On the CMS branch, CV components receive one
   ready-made `cv` object and must not import from `src/data/`. Work Experience and Honours &
   Awards must come through that object.
3. **Keep paid and volunteer roles apart.** `flattenExperience()` merges both into one list. A
   separate Work Experience section needs a field that says which kind each role is.
4. **Add an awards section.** `profile.honors` was unused before. It is now shown in the About
   section and on the ATS CV, so it needs a CV section key too.
5. **Split role text on blank lines.** A role's `description` can hold several points separated
   by `\n\n`. Each point is its own bullet on the CVs and its own paragraph on the site.
6. **Compare the print rules.** Both branches fixed blank pages when printing the styled CV. The
   CMS branch uses `.cv-print-scope` and `@page` margins. `main` removes everything outside
   `.cv-print-root` and prints at 93% scale to fit one A4 page. Keep one approach, then print.

## Check after joining

- `npm run snapshot` refreshes the backup copy of the content
- `npm test`
- `npm run test:e2e`
- `npm run build`
- Print the styled CV and download the ATS CV. Both must show LSEG and Technical Lead.

## Already decided

The site is the truth for dates. Remove these from the CMS branch's list of open questions:

- Software Engineer at AIESEC: Mar 2025 – Feb 2026
- Degree ends: Nov 2027
