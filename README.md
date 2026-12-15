# Lantern Lane Cat Rescue

INFO6150 Final Project: a React single-page app built with Vite, using hash-based deeplinking.

Lantern Lane is a fictional cat rescue whose cats live with foster families. You can meet the cats,
ask to visit one, and read answers to common adoption questions.

Live site: https://leah2020.github.io/lantern-lane/

## Running it

- Development: `npm install`, then `npm run dev`
- Built version: `npm run build`, then `npx serve dist`

## Pages

| Page | URL |
|---|---|
| Home | `#/` |
| Meet the cats | `#/cats` |
| Adoption FAQ | `#/faq` |

Any other hash shows Home. Reload, Back, and Forward always show the page that matches the URL.

## Routing

`App` keeps the hash in `page` state, starting from `window.location.hash`. Links call `goToPage`
(`preventDefault()`, `pushState`, `setPage`), and a `popstate` listener with cleanup handles Back and
Forward. `MainArea` renders one page at a time.

## Optional features (13)

1. **Hamburger menu**: a "Menu" button with `aria-expanded` below 48rem
2. **Adaptive menu**: the same links in a row from 48rem up
3. **Sticky navigation**: the header stays at the top on every page
4. **Modal**: "Plan a visit" opens a `<dialog>` with `showModal()`
5. **One-column form**: the visit form in that dialog
6. **JS validation**: your name and a 5-digit ZIP code
7. **Collected data**: sent requests stay listed under "Your visit requests" until reload
8. **Accordion**: 7 FAQ questions, each a button with `aria-expanded`
9. **Filtering**: the Topic menu on the FAQ page
10. **Search**: the search box on the FAQ page
11. **Alternating rows**: `:nth-child(even)` on the FAQ list
12. **Responsive layout**: the cat cards, Ali's story, and the FAQ filters change layout at 48rem
13. **CTA and non-CTA buttons**: at most one gold call to action per page

## Design principles

- **Proximity**: each cat's photo, name, and story share one card; each label sits right above its field.
- **Hierarchy**: page titles are largest, then section titles, then body text; headings never skip a level.
- **Balance**: everything sits in one centered column, and the two cat cards mirror each other on wide screens.
- **Emphasis**: gold marks only the page's call to action and the current page in the nav.

Images and their licenses are listed in `licenses.txt`.
