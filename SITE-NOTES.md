# Service Store: important notes for anyone editing this website

Read this before changing `index.html`. These fixes keep the site working on every phone.
Always start from the **latest files on GitHub**, never from an old copy, or these fixes get lost.

## Product pictures on iPhones (fixed 14 Dec 2026)
- Product cards are `<button>` elements. Safari gives buttons `align-items:flex-start`,
  which shrank the product picture to 0 width on iPhones (pictures invisible, but fine inside the product window).
- Fix in the CSS: `.card{align-items:stretch !important}` and
  `.card > .art, .card > .card-body{width:100%;align-self:stretch}`. **Do not remove.**
- Backup safety nets (script near the end of `index.html`): resize collapsed picture boxes,
  restart pictures that never load, and re-show pictures if something hides them. They do nothing on healthy phones.

## Older phones
- Do not use `??` or `?.` in the JavaScript: iOS 12–13 (iPhone 6 etc.) stop reading the code at them.
- Light mode (`html.lite`) turns off heavy effects only on weak Android phones and Android Facebook/Instagram browsers.
  iPhones always get the full effects (iPhones report few CPU cores on purpose, so don't use that to judge an iPhone).

## Check panel
- Open `servicestors.com/?debug` on any phone to see a green panel with the phone's iOS/browser version
  and the size/loading state of the product pictures on screen. Customers never see it.

## Visitors counter
- The shop writes daily counts to Firestore `stats/dYYYYMMDD` (people, views, countries).
- Store Manager → Visitors shows them. Needs the `stats` rule in Firestore Rules.
