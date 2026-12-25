# yasssssssserrr.github.io

My personal site: articles and projects on health data standards and medical imaging. Built with [Astro](https://astro.build) as static pages, without client-side JavaScript or third-party requests.

**Site:** <https://yasssssssserrr.github.io>

## Write an article

Add a Markdown file to `src/content/posts/`. The file name becomes the address.

```markdown
---
title: The title
description: One sentence for lists, search results and RSS.
date: 2026-12-23
category: Health data        # or: Medical imaging
tags: [FHIR, Data quality]
project: ch-ips-viewer       # optional: adds demo and code buttons for this project
featured: true               # optional: also show it on the home page
---

Text, with images from `./img/`.
```

The build fails if a field is missing or a category is misspelled. Projects are listed in `src/data/projects.ts`.

## Run

Needs Node.js 22.23.4 or later.

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build
npm test         # checks all internal links in dist/
```

A push to `main` builds, checks and deploys the site to GitHub Pages.

## Licence

Code: MIT. Articles: all rights reserved. Third-party material shown in screenshots keeps its own terms.
