# SEO and Projects Implementation Audit

Updated after local build and browser QA. This records repository and local-preview evidence; production deployment and indexing remain separate checks.

Status key: `[ ] NOT STARTED` · `[~] IN PROGRESS / PARTIAL` · `[x] COMPLETED AND VERIFIED` · `[-] NOT APPLICABLE` · `[!] BLOCKED`

## A. SEO Foundation

1. [x] Inspect current SEO implementation.
2. [x] Unique homepage metadata.
3. [x] Unique Projects metadata.
4. [x] Individual project metadata.
5. [x] Canonical URLs point to the emitted `/projects/` routes.
6. [x] Semantic HTML.
7. [x] Heading hierarchy checked across generated pages.
8. [x] `robots.txt` is generated and declares the sitemap.
9. [x] XML sitemap contains 19 canonical, indexable routes generated from source data; redirects and noindex pages are excluded.
10. [x] Public content is static HTML and crawlable without client rendering.
11. [x] Resume and 404 are noindex; the sitemap omits them.
12. [~] Legacy routes have local meta redirects and Vercel permanent redirects; production status codes are unverified.
13. [~] Local links and assets pass structural QA; external destinations were not exhaustively requested.
14. [x] Generated pages have unique titles and descriptions.
15. [x] Internal links pass structural QA and route checks.

## B. Structured Data and Social SEO

16. [x] Person schema uses the supplied identity and public profile links.
17. [x] WebSite schema.
18. [-] Separate WebPage schema is unnecessary for this static portfolio because collection, article, person and project entities are emitted where useful.
19. [x] Project pages emit CreativeWork schema.
20. [x] BreadcrumbList schema is emitted on project, article and Projects routes.
21. [~] JSON-LD is generated and rendered; no external Schema.org or Google validator was run.
22. [x] Open Graph title, description, URL and image metadata.
23. [x] Twitter/X card metadata.
24. [x] Default social preview and project-specific previews where a real project image exists.
25. [x] Favicon, Apple icon and web manifest links exist.

## C. Image and Performance SEO

26. [~] Existing JPEG previews are modest in size (56–224 KB); modern-format derivatives were not created.
27. [x] Images have descriptive alt text; structural QA checked generated image markup.
28. [~] Images have intrinsic dimensions; responsive `srcset` delivery is not implemented.
29. [x] Below-the-fold project images lazy-load; case-study hero images load eagerly.
30. [x] Image width and height attributes reserve layout space.
31. [x] Self-hosted fonts use `font-display: swap`; display/body/mono files are preloaded.
32. [~] No new runtime dependencies were added; the existing shared JavaScript bundle remains global.
33. [~] Shared CSS remains a single stylesheet (about 90 KB raw, about 14.5 KB gzip in this workspace).
34. [!] Core Web Vitals were not measured; Lighthouse is not installed and no production run was authorized or available.

## D. Projects Page

35. [x] Dedicated static `/projects/` route.
36. [x] Projects navigation and footer links point to the dedicated route.
37. [x] Projects hero with accurate project count and status context.
38. [x] Count is generated from the centralized six-project data source.
39. [x] Featured projects use the existing featured flag.
40. [x] Responsive project list checked at nine widths.
41. [x] Category filters work and combine with search.
42. [x] Live search covers project title, description, category and technologies; clear and empty states work.
43. [x] Featured, year-newest and alphabetical sorting work. The source only has project years, so no unsupported update dates are claimed.
44. [x] No-results state and reset control work.
45. [-] Project data is compiled into static HTML, so there is no asynchronous data-loading state.
46. [-] No project-data fetch exists; unknown slugs receive a 404 response.
47. [x] Live and repository links render only when present in verified source data.

## E. Individual Case Studies

48. [x] Static `/projects/<slug>/` routes are emitted for all six projects.
49. [x] Project facts remain centralized in `src/content.mjs`.
50. [x] All project routes use a shared case-study template.
51. [x] Overview, problem, objectives and contribution sections use supplied project content.
52. [x] Technologies are rendered from project data.
53. [x] Architecture, implementation notes, challenges and decisions render where supplied.
54. [x] Genuine screenshots or existing diagrams are used where available.
55. [x] Live and GitHub actions appear only when source data provides a URL.
56. [x] Related projects render from the centralized project collection.
57. [x] Breadcrumbs render on each case study.
58. [x] Previous/next project navigation renders.
59. [x] Case studies have unique title, description, canonical, social and structured metadata.
60. [x] Unknown project slugs return 404 in local preview.

## F. Testing and Deployment

61. [x] Direct navigation to all six case-study routes passed.
62. [x] Case-study refresh passed.
63. [x] Browser back and forward passed.
64. [x] Project search passed.
65. [x] Category filtering passed.
66. [x] Sorting passed.
67. [~] Link presence and safe external-link attributes were checked; external destinations were not all opened.
68. [x] All 21 public routes were checked at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 pixels with no horizontal overflow.
69. [x] Axe WCAG 2.0/2.1 A/AA scan passed with zero violations on 21 routes in both themes.
70. [x] Sitemap URLs were checked against emitted pages.
71. [x] `robots.txt` was checked for its sitemap declaration and crawl allowance.
72. [~] JSON-LD source and generated markup are present; external schema validation remains outstanding.
73. [x] `node scripts/build.mjs` completed successfully and emitted 28 HTML files.
74. [x] Functional and visual browser runs reported no unexpected console errors.
75. [x] Visual QA reported no failed requests for its desktop/tablet/mobile route set.
76. [!] Production domain, Vercel redirect behavior and HTTP status codes remain unverified. No deploy, commit or push was performed.
77. [x] Google Search Console instructions are below; ownership verification and submission require the account owner.
78. [x] This audit records verified work and outstanding checks.

## Production and Search Console Follow-up

The canonical origin in `src/content.mjs` is set to `https://rohan-zes.run-on.dev`, the production URL supplied in the request. That hostname could not be opened by the available web verifier. The previous `rohan-portfolio.vercel.app` address resolved publicly to a different Rohan portfolio, so it is no longer used for generated canonicals or the sitemap. Confirm the intended domain and Vercel project mapping before release.

After the site is deployed to the intended host:

1. Add the actual production domain as a Google Search Console property.
2. Verify ownership using the DNS TXT record Google supplies.
3. Submit `https://rohan-zes.run-on.dev/sitemap.xml` under Sitemaps.
4. Inspect the homepage, `/projects/` and each important case-study URL.
5. Confirm canonicals, HTTP status codes, redirects and structured data on the live host.
6. Request indexing for the Projects page and case studies where appropriate.

No Search Console token, indexing result or production deployment success is claimed here.
