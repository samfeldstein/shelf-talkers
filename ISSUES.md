# Issues

Known problems and small cleanups found during a review on 2026-10-13.

## Bugs

- [ ] **The custom font field requests a stylesheet on every keystroke.** [FontFamily.vue](src/components/FontFamily.vue) runs `updateFontFamily` on `@input` and appends a new Google Fonts `<link>` each time, so typing "Roboto" requests "R", "Ro", "Rob", and so on. Debounce the field or update on `change`, and reuse a single `<link>`.
- [ ] **Large logos fail silently.** [useLogo.js](src/composables/useLogo.js) stores the logo as a base64 data URL, which is about a third bigger than the file, and `localStorage` holds roughly 5 MB per site. A logo over about 3.5 MB throws a `QuotaExceededError` that nothing catches. The "5 MB or less" note in [LogoUpload.vue](src/components/LogoUpload.vue) is also too generous. Catch the error, tell the user, and correct the limit, or downscale the image before saving it.
- [ ] **Wide cards run off the printed page.** The print grid in [CardContainer.vue](src/components/CardContainer.vue) is always two columns, so any card wider than about 5.25 in. overflows a landscape letter page. Something like `repeat(auto-fill, var(--card-width))` would fit as many columns as the page allows.
- [ ] **Google Fonts preconnects on every page load.** [Head.astro](src/components/Head.astro) preconnects to fonts.googleapis.com and fonts.gstatic.com even when no custom font is set. The help page's privacy note mentions Google Fonts, but the connection only needs to happen once someone enters a font.
- [ ] **Saved settings wait for the Options button.** Card size, font sizes, logo height, and the custom font are applied by the `client:only` islands inside the Options modal, and the modal is `client:visible`. Until the Options button has been on screen, saved settings aren't applied to the page, so printing before the modal has loaded (for example, after scrolling past it on a phone) can use the default sizes. Apply saved settings on load, outside the modal, for example from a small `client:load` island or an inline script.
- [ ] **Old email address.** The [help page](src/pages/help.astro) and [404 page](src/pages/404.astro) link to `samfeldstein@pm.me`. The other sites now use sam@samfeldstein.com.

## Cleanup

- [x] **Old vanilla JS version.** Nothing imports the 17 files in [src/scripts/](src/scripts/). They're left over from before the Vue rewrite.
- [x] **Committed Astro package files.** `node_modules/astro/` (32 files) is committed because of a `!node_modules/astro/` exception in [.gitignore](.gitignore), probably by accident. Remove it from git and drop the exception.
- [x] **No lockfile.** `package-lock.json` is gitignored, so every Cloudflare build installs whatever versions match the `^` ranges at that moment. Commit the lockfile for reproducible builds.
- [x] **Dead code:**
  - The commented-out old template at the top of [CardContainer.vue](src/components/CardContainer.vue), and its unused `exampleCard`
  - A leftover `console.log` in `updateCard` in [Card.vue](src/components/Card.vue)
  - A duplicate `useCards()` call and an unused `cards` in [CreateCardForm.vue](src/components/CreateCardForm.vue)
  - `src/images/compshop-logo.svg`, which isn't used; the app loads the copy in `public/`
- [ ] **No way to delete a single card.** The only option is "Clear Cards," which removes everything without asking for confirmation.
- [ ] **Default branding.** The default logo and the preview card's attribution still reference Composition Shop. Decide whether they should stay as the defaults.
- [x] **Stale git remote.** The local `origin` still uses the old repo name, `samfeldstein/shelf-talker`. GitHub redirects it to `shelf-talkers`, so pushes work, but it's worth updating:

  ```bash
  git remote set-url origin https://github.com/samfeldstein/shelf-talkers.git
  ```
