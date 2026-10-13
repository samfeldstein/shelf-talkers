# Shelf Talkers

A small web app for making shelf talkers, the short recommendation cards that bookstores put on the shelf next to a book. You write the cards, adjust the size, fonts, and logo, and print a sheet that's ready to cut. It's live at [shelftalkers.samfeldstein.xyz](https://shelftalkers.samfeldstein.xyz).

I built it while working as a bookseller, partly to be useful at the store and mostly for practice. The repo is public mainly as a code sample, but you're welcome to fork it and make it your own.

## Stack

- [Astro](https://astro.build) for the static pages
- [Vue 3](https://vuejs.org) for the interactive parts
- Sass for styles
- Cloudflare Workers static assets for hosting

There's no backend. Everything runs and is saved in the browser.

## How it works

### An Astro shell with Vue islands

Astro renders the page structure as static HTML: the header, the control panel ([Controls.astro](src/components/Controls.astro) and [Options.astro](src/components/Options.astro)), and the [help page](src/pages/help.astro). Only the interactive pieces are Vue components, and each one hydrates only when it needs to:

- `client:load` for the form that creates a card, since that's the first thing people reach for.
- `client:visible` for buttons and modals, which can wait until they're on screen.
- `client:only="vue"` for anything that reads saved settings on load, like the cards, the font controls, and the preview. These skip server rendering entirely. Otherwise, the page would show the default value first and then jump to the saved one.

### Shared state across islands

Each island is its own Vue app, but several of them need the same data. For example, the "Clear Cards" button has to empty the list that another island renders. [useCards.js](src/composables/useCards.js) and [useLogo.js](src/composables/useLogo.js) solve this with refs defined at the module level. Every island that imports one of these composables gets the same module instance, so they all share one reactive state.

The composables also handle saving. `useCards` watches the card list deeply and writes it to `localStorage` on every change. `useLogo` reads uploaded images with `FileReader` and stores them as data URLs, so a custom logo survives a reload.

### Editing cards in place

[CreateCardForm.vue](src/components/CreateCardForm.vue) adds a card from a form in a modal. After that, each field on a [card](src/components/Card.vue) is `contenteditable`, so you can fix a typo by clicking on it. When a field loses focus, the card emits an `update` event with its index, the field name, and the new text, and [CardContainer.vue](src/components/CardContainer.vue) passes that to `updateCard`.

### Customization through CSS variables

The settings in the Options modal don't touch the cards directly. Each control writes a CSS custom property on `:root` and saves the value to `localStorage`:

- Card width and height in inches (`--card-width`, `--card-height`)
- Font sizes in pixels for the title, author, blurb, and attribution
- Logo height
- Font family: you can enter any installed font or a Google Fonts name, and [FontFamily.vue](src/components/FontFamily.vue) loads it on demand

The card styles read those variables, so a change shows up on every card at once. A preview card in the Options modal is drawn at the printed size, so you can check the result before printing.

### Printing

On screen, cards wrap to fit the window. In print, [the print styles](src/styles/_print.scss) and the print rules in [CardContainer.vue](src/components/CardContainer.vue) switch to a two-column grid sized in real inches with no gaps between cards, so the sheet is ready to cut. Cards won't split across pages, the page is set to landscape, and every control is hidden with a `.no-print` class. The Print button just calls `window.print()`.

### Privacy

Cards, settings, and logos stay in the browser's `localStorage`. Nothing is sent to a server. The one exception is the custom font option, which loads fonts from Google Fonts, and the [help page](src/pages/help.astro) says so.

### Details

- Modals use the native `<dialog>` element ([Modal.vue](src/components/Modal.vue)).
- The help page has a sticky table of contents in a sidebar on desktop and a compact one at the top on mobile.
- The interface uses self-hosted Cormorant Garamond, with Grusskarten Gotisch as a display face.
- [public/_headers](public/_headers) sets long-lived caching for fonts, images, and hashed assets.

## Project structure

```text
├── astro.config.mjs        Site URL and the Vue integration
├── wrangler.jsonc          Cloudflare static assets config
├── public/                 Default logo, fonts, favicon, cache headers
└── src/
    ├── pages/              The app, the help page, and the 404 page
    ├── layouts/Base.astro  Page shell
    ├── components/         Astro layout pieces and Vue islands
    ├── composables/        Shared card and logo state
    └── styles/             Sass tokens, page styles, and print styles
```

## Running it locally

```bash
npm install
```

```bash
npm run dev
```

To build the site and preview the result:

```bash
npm run build
```

```bash
npm run preview
```

## Reuse

Forks are welcome. To use it for your own store, replace the default logo at `public/compshop-logo.svg`, or upload your logo in the app's Options. The help text and the copy are mine, so please rewrite those rather than republishing them.
