# Akshara Interiors 3D Website

Five static HTML pages with a programmatically generated Three.js apartment.

## Preview
Run `python -m http.server 8000` in this folder and open http://localhost:8000. A local HTTP server is needed for ES modules.

## Before publishing
1. Set verified international-format `phone` and `whatsapp` numbers in `assets/site.js` (e.g. `919876543210` without +).
2. Replace portfolio placeholders with actual authorized completed-project photographs and verified descriptions.
3. Confirm business details, add logo, favicon, social image, canonical URLs, sitemap and privacy policy.
4. Test mobile WebGL and contact buttons.
5. Deploy to GitHub Pages / Cloudflare Pages for preview. These services' default URLs are public to anyone with the link; they are **not private authentication**. For truly private review, use access controls or a password-protected staging host.

## Notes
- Three.js is loaded via CDN; network access is required.
- The 3D model is conceptual, not a depiction of a completed client project.
- No backend or analytics is included.
