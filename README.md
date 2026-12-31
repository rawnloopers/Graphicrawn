# Portfolio

The portfolio of Ron Rhasdy A. Ilupa. It is a plain HTML, CSS and JavaScript site with no build step.

- **Change what it says:** edit [`content.js`](content.js). The page, the CV and the assistant all read from it. The email address and the page headings are in `index.html`. The portfolio address on the CV is `site` in `content.js`; if the site moves, change it there. Keep each CV version to two pages.
- **Add a project screenshot:** upload it to the `images` folder, then add `image: "images/your-file.jpg"` and an `alt` description to the project in `content.js`. The project then moves up to "Best work". The first three there also show on Home.
- **Add a certificate:** upload it to [`certificates`](certificates), then add a line to `certificates` in `content.js`.
- **Change more than one file:** also give every `v=` in `index.html` the same new value, so that phones do not mix old and new files.
- **Make a CV:** open CV in the menu, choose a version and save it as a PDF. The versions are `cvVersions` in `content.js`.
- **Keep in mind:** this repository is public. The CV leaves out a phone number, address and references on purpose.

## Turn on the AI assistant

Until this is done, the site answers questions by looking them up in `content.js`, without AI.

1. Create a free [Cloudflare](https://dash.cloudflare.com/sign-up) account. Stay on the free plan: past its daily allowance, requests fail and the site goes back to looking answers up, so there is nothing to pay.
2. In Workers & Pages, create a Worker from this repository. Set its root directory to `assistant` and keep the deploy command `npx wrangler deploy`.
3. Copy the Worker's address into `assistantUrl` in `content.js`.

The assistant only answers requests from `https://rawnloopers.github.io`. If the site moves, change `ALLOWED_ORIGINS` in `assistant/index.js`.
