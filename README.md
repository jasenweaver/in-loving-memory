# In Loving Memory

A public concept demo for a memorial platform combining digital tributes, QR plaques, flowers, and gravesite care. The partner dashboard is available at `/#/opportunity`; Samuel Whitaker's sample memorial is at `/#/memorial/samuel-whitaker`.

## Run locally

Use Node 24 and run `npm ci`, then `npm run dev`. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` to verify the source. Run `npx playwright install chromium` and `npm run test:e2e` to verify the production build at desktop, tablet, and mobile viewport sizes. `DEMO_TEST_URL` targets an existing deployment. `DEMO_CHROMIUM` can select an installed Chromium binary.

## Deploy

Deploy the static `dist` directory over HTTPS. The app uses relative assets and hash paths, so deep links work with static hosts, including project-subpath hosting. The checked-in QR PNG points to the current public demonstration. The downloadable QR on each memorial is generated from the current site URL.

The included GitHub Actions CI definition checks the application and publishes a build artifact when installed in GitHub. To enable publishing, set the Pages source to GitHub Actions in the repository settings and run the deploy workflow. The workflow regenerates the bundled QR from the configured Pages address, including the project path. Keep hosting limited to a non-transactional concept. See [GitHub Pages usage limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

All people, testimonials, burial records and purchases are fictional. The marketplace does not collect payments or transmit orders. Use fictional inputs and generated images. See [architecture](docs/architecture.md), [business model](docs/business-model.md), and [MVP roadmap](docs/roadmap.md).
