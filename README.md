# Λαογραφικός Όμιλος Χανίων: website

One page, built with Tailwind CSS 4 and daisyUI 5. Open `index.html` in a browser to see it.

## Change something

You need Node.js 20 or newer. Once, in this folder:

    npm install

While you work, keep this running. It rebuilds `css/site.css` each time you save:

    npm run dev

Before you commit, run `npm run build`. Never edit `css/site.css` by hand, it is overwritten.

## Where things are

| File | What it holds |
| --- | --- |
| `index.html` | The sections of the page |
| `js/content.js` | Dances, class timetable, events, contact details and photo captions, in Greek and English |
| `js/site.js` | Hero video, menu, language switch, dances, carousel |
| `src/theme.css` | The daisyUI theme: all colours, corners and sizes |
| `src/site.css` | Fonts, and the few styles Tailwind has no class for |
| `css/logo.css` | The logo as a shape that takes the theme's colour |
| `css/site.css` | Built file that the page loads |
| `hero/`, `dance/`, `photo/`, `logo/` | Pictures and video |

## Colours and themes

No colour is written in the page itself. Everything uses the daisyUI names (`primary`, `secondary`,
`neutral`, `base-100` and so on), and the logo too. The page uses the
ready theme `retro` now. The group's own theme, `omilos`, is in `src/theme.css`.

To change the colours:

1. Make a theme at https://daisyui.com/theme-generator/ and name it `omilos`.
2. Copy its CSS and replace the block in `src/theme.css` with it.
3. Set `data-theme="omilos"` at the top of `index.html`.
4. Run `npm run build`.

| Name | Where it shows |
| --- | --- |
| `base-100`, `base-content` | Page background, its text and the logo |
| `base-300` | Thin lines |
| `primary` | Buttons, dances section |
| `secondary` | "Κάλεσέ μας να χορέψουμε" section |
| `neutral` | Photo section, footer, shade over the hero video |

To use another ready theme, change `data-theme` at the top of `index.html`. Included:
`light`, `retro`, `cupcake`, `autumn`, `lemonade`, `garden`, `caramellatte`. For others, add the
name to the `themes:` line in `src/site.css` and rebuild.

## Before it goes public

- The class timetable and the photo captions are samples.
- Four of the five dance pictures are stand-ins.
- The hero video carries the "Βιγλάτορες" logo: ask for permission or replace it.
- Ask the people in the photos, and whoever took them.
