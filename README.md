# Gelo | Personal Portfolio

A responsive React portfolio for a creative developer and digital designer based in the Philippines. The sample projects and experience entries are editable examples.

## Install and run

Use Node.js 20.19+ or 22.12+ (an active LTS version is recommended).

```sh
npm install
npm run dev
```

Vite prints the development URL. Run `npm run build` to compile the production site and `npm run preview` to check the compiled output. Use `npm ci` when you want installation from the committed lockfile.

## Folder structure

| Path | Contents |
| --- | --- |
| `src/components` | Header, footer, project cards, and scroll reveal |
| `src/sections` | Home page sections |
| `src/pages` | Home, project archive, case studies, and fallback route |
| `src/layouts` | Shared site layout |
| `src/data` | Personal details, projects, skills, and experience |
| `src/hooks` and `src/utilities` | Route positioning and metadata |
| `src/assets` | Editable local SVG artwork |
| `public` | Favicon, résumé placeholder, and hosting rewrite |
| `src/styles.css` | Tailwind v4 CSS-first theme, styles, and responsive rules |

## Customize

- Update `src/data/personal.js` with your bio, working email address, LinkedIn profile URL, and résumé URL. The current email and LinkedIn URL are placeholders. Replace `public/resume.html` or point the résumé URL to a PDF in `public`.
- Edit the projects in `src/data/projects.js`. Each unique slug generates a route at `/projects/:slug`. Edit `featuredProjectSlugs` to choose and order the projects on the homepage. Update the image import and descriptive alt text when you replace the artwork.
- Replace the editable experience and skills in their respective data files. Update the default title, description, and social metadata in `index.html` when rebranding. Case-study metadata is updated client-side.
- Change color and font tokens in `src/styles.css`. Tailwind v4 uses the CSS theme and Vite plugin, so there is no separate Tailwind config file.

## Deploy

Build the site and publish `dist/` using a static host (for example, Netlify or Cloudflare Pages). Set the build command to `npm run build` and the output directory to `dist`. Serve the site from the domain root. Configure an SPA fallback to `index.html` for requests that don’t match a real file so direct links and refreshes on case studies work. The included `public/_redirects` provides that rule for Netlify and Cloudflare Pages. On other hosts, set the equivalent rewrite.

If case studies need their own social sharing previews on platforms that don’t run JavaScript, add build-time prerendering or configure per-route metadata at the host.
