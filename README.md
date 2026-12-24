# Neighbourhood

A private proposal for the café on Gouraud Street. The page is marked noindex, nofollow. The logo and photographs belong to the café. Obtain approval before any public release. The menu snapshot was supplied on 23 December 2026.

The coffee board uses the five overhead photos, their supplied colours and menu prices. Native radio buttons work without JavaScript. Choosing a different coffee triggers a 440 ms directional slide and crossfade of both the outgoing and incoming hero artwork (cup, name and price). The direction follows the order of the choices. CSS handles the transition, including without JavaScript; rapid selections automatically interrupt the previous transition. The colour and menu link update immediately, there is no automatic rotation, and reduced-motion preferences disable the transition. The original compass and Familjen Grotesk regular and bold are used throughout.

## Run locally

Use Node.js 22 or 24 and npm. Extract the archive before running these commands in the project folder.

```sh
npm ci
npm start
```

The development server runs at http://localhost:3000 by default. Restart after changing the source images or the browser script. To make and verify the production export, run the following commands.

```sh
npm run build
npm test
```

Serve the contents of `out/` at the root of a static web host. Assets use root-relative URLs. Opening index.html directly from disk will not load them. With Python installed you can use `python -m http.server 8080 --directory out` and visit http://localhost:8080.

## Updating the proposal

- Keep priceUSD in data/menu.json as a string with two decimal places. Each item ID must appear exactly once in data/menu-layout.json. The CSV is a reference copy.
- Set hours, contact details and directions in data/business.json. The status uses the daily schedule in the supplied time zone. Without JavaScript the daily hours remain visible.
- Leave wholeCakeEnquiry.enabled false until the café confirms availability. Enabling it and rebuilding adds the enquiry form. The visitor reviews the draft in their own email application before sending. There is no order submission or server storage.
- Replace images under images/photos with larger originals of the same framing, names and file types. Keep the manifest dimensions as the display bounds. The build creates WebP assets. Font licences are in public/fonts.
- On Vercel the production address is picked up by itself. Set SITE_URL to a new absolute site origin before building for another host. Check the share image and structured data. The robots setting remains in app/layout.tsx until explicitly changed.

## Structure

The Next.js App Router renders one static page. The opening is independent of the other enhancements and skips deep links and reduced motion. Start a fresh browser session to see it again. The page has no client components. The build inlines the compiled stylesheet and discards Next's hydration scripts on this route. The TypeScript visitor script handles coffee selection focus management, current hours, group highlighting and the optional email draft. If adding interactive React components or client-side routing later, remove the static optimization step from the build first.

The test suite checks the finished HTML against both menu JSON files, including price strings, unavailable table cells, enquiry visibility, phone, plain hours, structured data and noindex.

## Standalone HTML

Open Neighbourhood.html in a browser. To refresh this file after a production build, run `node scripts/standalone.mjs`. The maps and Instagram destinations require internet access.
