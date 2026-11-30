# Catastic Rescues Website

Simple static site for GitHub Pages.

## How to Update Cats

1. Edit `cats.js`
2. Add a new object, change details, or set `adopted: true` to mark as adopted (or delete the entry).
3. To add a new photo: put the image in the `images/` folder and reference it in the `image` field.
4. Commit and push to your GitHub repository.

## Files

- `index.html` – main page
- `cats.js` – **edit this to update available cats**
- `script.js` – renders the cats
- `style.css` – styles
- `images/` – photos and logo
- `adoption-form.pdf` – downloadable form

## Hosting on GitHub Pages

1. Create a new public repository (or use an existing one).
2. Upload all files from this folder to the root of the repo (or into a `docs` folder and set source to `/docs`).
3. Go to Settings → Pages → set source to main branch / root.
4. Your site will be at `https://yourusername.github.io/reponame/`

Email contact and Venmo QR are included. Update as needed in `index.html`.
