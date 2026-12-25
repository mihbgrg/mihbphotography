# MIHB Photography website

Static site — open `index.html` in a browser, or host the folder anywhere (Netlify, GitHub Pages, etc.).

```
index.html        page markup
css/style.css     all styling
js/photos.js      EDIT THIS: your photos, hero and about images
js/main.js        gallery, lightbox, nav, form logic
photos/           put your image files here
favicon.svg, site.webmanifest, robots.txt, 404.html
```

## Adding photos
1. Copy images into `photos/`.
2. In `js/photos.js` add lines like `{src:"photos/shot1.jpg", title:"Golden Hour", cat:"Portrait"},`.
3. Optionally set `HERO_IMAGE` and `ABOUT_IMAGE`.

Add a `sitemap.xml` once you have your domain.
