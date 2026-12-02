# BloomTask — GitHub Pages edition

This edition retains the original BloomTask CSS, logo, and page markup while removing PHP execution so the pages can be served as static HTML.

## Publish
1. Upload the contents of this folder to the root of your GitHub repository (not the enclosing folder).
2. In GitHub, open Settings → Pages.
3. Choose Deploy from a branch → `main` → `/ (root)` → Save.
4. Wait for deployment, then open the Pages URL.

## Important limitations
GitHub Pages only serves static files. PHP, MySQL, PHP sessions, and server-side Gemini API calls do not run here. Login, registration, database-backed tasks, and Bloom AI therefore cannot work as in the original PHP application. The original CSS and logo are retained; dynamic PHP-generated values and loops are not executed. Use the InfinityFree deployment for the complete application.
