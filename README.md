# Ding Xu (徐丁) — Personal Academic Homepage

Clean, zero-dependency static academic homepage designed for **OpenReview** registration and scholarly visibility.

## Included Files

- `index.html` — Main webpage (defaults to English for OpenReview, with built-in EN / 中文 toggle and Schema.org academic metadata)
- `styles.css` — Responsive light/dark academic theme styling
- `script.js` — Theme switcher, bilingual toggle, one-click email copy, and subtle scroll interactions

## How to Publish on GitHub Pages (Free Public URL for OpenReview)

OpenReview requires a publicly accessible personal homepage URL. The fastest and most reliable way is **GitHub Pages**:

1. Create a public GitHub repository named `<你的GitHub用户名>.github.io` (e.g. `dingxu-shu.github.io`).
2. Upload `index.html`, `styles.css`, and `script.js` to the root of the `main` branch.
3. In the repository, go to **Settings → Pages**, ensure **Source** is set to **Deploy from a branch** (`main` / `/ (root)`), and save.
4. Wait ~1–2 minutes; your personal homepage will be live at:
   `https://<你的GitHub用户名>.github.io`
5. Enter this URL in the **Homepage** field when registering your OpenReview profile, using your institutional email `18616358082@shu.edu.cn`.

## Future Customization Tips

- **Add a profile photo**: Place `avatar.jpg` in this folder and follow the comment inside `index.html` under `.profile-card` to swap the `DX` monogram for your photo.
- **Add OpenReview / GitHub / Google Scholar links**: Uncomment the `.social-row` block in `index.html` and fill in your URLs.
- **Add publications**: Uncomment and duplicate the `.pub-item` template in `index.html` once your first paper or preprint is released.
