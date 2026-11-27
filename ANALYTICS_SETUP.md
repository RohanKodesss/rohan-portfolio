# Umami analytics setup

The site uses Umami Cloud for tracking and its official API for dashboard data. The visitor tracker is added at build time only when `UMAMI_WEBSITE_ID` is set. The analytics API key, dashboard password and cookie signing secret stay in Vercel server environment variables; they are never emitted into the browser bundle.

## Configure production

1. In Umami Cloud, add the deployed portfolio domain as a website and copy its website ID.
2. Create a read-only API key in the Umami account settings.
3. Add these production environment variables in Vercel:

   - `UMAMI_WEBSITE_ID` — public tracking website ID.
   - `UMAMI_API_KEY` — private Umami Cloud API key.
   - `ANALYTICS_PASSWORD` — a strong, unique password for `/analytics/`.
   - `ANALYTICS_SESSION_SECRET` — a random secret with at least 32 bytes of entropy.
   - `UMAMI_SCRIPT_URL` — optional; defaults to `https://cloud.umami.is/script.js`.
   - `UMAMI_API_URL` — optional; defaults to `https://api.umami.is/v1` (set the documented region URL if the account is hosted in another region).

4. Redeploy after adding `UMAMI_WEBSITE_ID`, because it controls whether the tracking script is included in the static build. The API credentials take effect in the serverless function at runtime.
5. Open the site, visit a few public pages and project links, then confirm page views and the `project-open` / `project-link` events in the Umami dashboard. It can take a short time for new events to appear.
6. Open `/analytics/`, sign in with `ANALYTICS_PASSWORD`, and check the date ranges. The dashboard displays Umami's actual response values and shows empty states when there is no recorded data.

The `/analytics/` document is `noindex`, excluded from `sitemap.xml`, and disallowed in `robots.txt`. More importantly, all analytics data requests require a signed, `HttpOnly`, `Secure`, `SameSite=Strict` session cookie. A visitor can download the empty dashboard shell but cannot retrieve Umami data or credentials without authenticating. Sessions expire after eight hours. The API rejects cross-origin requests and returns no-store responses.

## Local development

Set the same variables in the local shell before running the build. To use login locally over plain HTTP, Vercel's `Secure` cookie will not be accepted by a browser; use an HTTPS local tunnel or verify the page's setup/unauthorized states locally. Do not add real API keys to the repository or a public `.env` file.

## Current configuration status

No Umami website ID, API key, dashboard password or session signing secret was present in the inspected repository/environment. The integration is implemented, but tracking collection, private sign-in and production analytics cannot be verified until these values are added to the deployment environment and a new deployment is built.
