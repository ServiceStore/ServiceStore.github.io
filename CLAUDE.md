# CLAUDE.md: read this first

You are working on the Service Store website. Claude Code reads this file at the start of every chat.

**At the start of every chat:** fetch the newest files from GitHub `main` and compare them with these notes. If they disagree, GitHub is right.
**At the end of every chat:** tell the owner what changed, and give a short text to add to this file. The owner uploads `CLAUDE.md` by hand, so say clearly when it must be uploaded too.
Never write passwords, Gmail codes or keys in this file. This file is public on the website (like `SITE-NOTES.md`).

# Service Store: notes for a new Claude chat

State of the site on 28 Dec 2026. Read all of this before changing anything.
If these notes and the files on GitHub disagree, GitHub is right.

## The website
- Service Store (سێرڤس ستۆر) sells digital goods: subscriptions, game currency, Xbox and Steam games, gift cards.
- Live site: https://servicestors.com ("stors" is spelled this way on purpose).
- Code: GitHub repo `ServiceStore/ServiceStore.github.io`, branch `main`. Cloudflare Pages publishes it about 1 minute after each upload.
- Also read `SITE-NOTES.md` in the repo. It has the iPhone picture fix and the rules for old phones.
- Firebase project `service-store-56d6d` holds sign-in, reviews, the saved catalog, pictures, the order counter and visitor counts.
- Languages: Kurdish Sorani (`ckb`, the default), Arabic and English. Prices are in Iraqi dinar.

## How the owner wants to work
1. **Show a preview picture first.** Send files only after the owner says yes. A small bug fix can go out together with its preview.
2. The owner works on an iPhone and uploads files to GitHub by hand. Send as few files as possible, and say exactly which ones to upload and in what order.
3. Use short, simple English.
4. Kurdish text must be simple and correct. If you are not sure of a Kurdish word, use the English word. Keep game words in English (Credits, Battle Pass, Skins, Operators).
5. Add only what was asked for. No privacy policy page and no help links.
6. Do not mention WhatsApp or Instagram on the site or in replies. Customers are sent to Messenger to order. TikTok is allowed only as the follow button (`SETTINGS.socials.tiktok`, asked on 28 Dec) and the TikTok Coins product (asked on 1 Jan 2027).
7. Never ask for passwords or Gmail codes. If one appears in the chat, tell the owner not to share it.
8. The owner prefers new product pictures inside the files, not as separate files. Make them small (about 440 px, JPEG quality 75), because every picture inside `index.html` slows the site.
9. Every new product needs a picture, a price and its benefits. Check the benefits are true.
10. If a text would promise something the product does not include, say so before adding it.

## Files
| File | What it does |
|---|---|
| `index.html` | The whole shop. Has its own copies of the data, catalog and reviews code inside it |
| `data.js` | Products, sections and settings. Used by Store Manager |
| `catalog.js` | Loads and saves the catalog, and holds the one-time updates. Used by Store Manager |
| `admin.html`, `admin.js` | Store Manager, for the owner only |
| `reviews.js`, `reviews.html`, `reviews-page.js` | Reviews and sign-in |
| `style.css` | Style for the Store Manager and reviews pages. The shop has its own styles inside `index.html` |

## Rules when changing code
- **Always start from the newest files on GitHub.** More than one chat works on this site. An old copy would delete the other chat's work.
- A product, section or catalog change must go in **both** places: the separate file (`data.js` or `catalog.js`) and the copy inside `index.html`.
- The catalog saved by Store Manager wins over `data.js`:
  - New products need `isNew:true`, or they will not appear for the owner's saved catalog.
  - To change an existing product or section, add a one-time update in `mergeNew`, in both `catalog.js` and `index.html`. The last number used is `cat.fixes = 31`, so the next is 32.
  - To replace a product picture, raise that product's `imgFix` number.
- After a catalog change, the owner opens Store Manager and taps **Save**.
- Test before sending: phone size (390 px), no JavaScript errors, and with an older saved catalog.
- Do not use `??` or `?.` in the shop's JavaScript.

## Section order
Movies & Anime, Game Pass, PlayStation Plus, AI & More, Xbox Games, Laptop & PC Games, Game Currency & DLC, Mobile (hidden when empty), Gift Cards & Social Media Coins (key `gift`). There is no VPN section any more: Surfshark, ExpressVPN and NordVPN are in AI & More, because the owner wanted fewer sections.

## What was done recently
- Speed: smaller pictures, the first slider picture loads early, Firebase starts after the page loads, shorter opening animation (1.7 s).
- Apple / iTunes gift card shows prices again since 28 Dec (the `askPrice` code is still there if it is needed again).
- Added: R6 Credits 600 / 1,200 / 3,300, Minecraft Realms Plus, Xbox Gamertag change, Super Duolingo, and two Steam games.
- PUBG UC has a purple moving light, like the rest of its section.
- Store Manager: log out button, logs out after 1 hour, or after 20 minutes without use.
- Store Manager login: the Gmail link goes to `/admin`, and the page now says why if a link fails. The owner has not yet confirmed that this fixed the login.
- Christmas: Santa hat on every logo from 1 December to 10 January (`html.xmas`).

### Done in another chat (found in `index.html`)
- V-Bucks and R6 Credits are joined into one product each, with tabs for the amounts (`groupPickers`, `picker:true`).
- New products: CapCut Pro, Marvel Rivals Coins, Dead by Daylight Auric Cells, Rocket League Credits, Rainbow Six Siege Membership.
- Smaller Xbox game pictures, and no star label on Super Duolingo and CapCut Pro.

## Still to do
1. Done on 28 Dec: the 5 products from the other chat and PlayStation Plus are now in `data.js`. All 450 products are the same in `data.js` and `index.html`.
2. `index.html` is about 890 KB because of the pictures inside it. Once the owner has saved in Store Manager, check whether those pictures can be moved out.
3. **After 10 January:** change `manifest.webmanifest` back to `icon-192.png` and `icon-512.png`. It now points to `icon-santa-192.png` (on GitHub) and `icon-santa-512.png` (never uploaded). The Santa hat inside the site and the iPhone icon go back by themselves.
4. Google sign-in shows the Firebase address. The fix needs Google Cloud, which did not offer Iraq as a country, so leave `authDomain` as it is.
5. Ideas not started: New Year offer banner, more Steam games.

---

# Added by the Fortnite chat (checked against GitHub `main` on 28 Dec 2026)

The Fortnite chat made the offer videos and several website changes. I fetched the newest `main` and compared it. The `index.html` on GitHub is exactly the last `index.html` the Fortnite chat sent. So nothing from the Fortnite chat is waiting to be uploaded, except what is listed under "Not finished" below.

## How the Fortnite chat worked
- The owner asked for the Fortnite chat to write in English from now on.
- That chat had no GitHub access. It could not push, so every change was sent as files, and the owner uploaded them by hand.
- Files were sent without a preview picture first. The owner did not object, but rule 1 above still stands for new chats.
- Before every change, the Fortnite chat fetched the newest GitHub files. It once found that its old copy was behind, and rebuilt on the newest file. Keep doing this.

## Website changes done in the Fortnite chat (all live on GitHub now)
1. **Tabs for game currency.** A product with `picker:true` shows one tab per amount. The picture, the price and the description change when a tab is tapped. The code is in `index.html`: `PICKER_DEFS`, `groupPickers`, `pkHero`, `pkTabs`, `updatePicker`, plus the `.pk-*` styles and the `best_value` text in 3 languages. The biggest pack gets a "Best value" label.
   - **V-Bucks:** `fn-gift-800`, `fn-gift-1600` and `fn-gift-2400` are joined at run time into one product, `fn-vbucks`.
   - **R6 Credits:** `r6-credits-600`, `-1200` and `-3300` are joined into `r6-credits`.
   - `groupPickers` runs again every time the saved catalog loads. So price edits made in Store Manager on the old separate products still show. Store Manager and `data.js` still list the old separate products.
   - Old carts are moved to the new ids (`PICKER_OLD`). The slider ids are replaced too.
   - The store card shows the picture of the cheapest pack (the owner asked for this).
   - On a phone the picture box is square, so the picture is never cut. Pictures marked `wide:true` use a 16:9 box.
2. **New products.** All have `isNew:true`. All are in the section "Game Currency & DLC" (`cat:"fortnite"`), except CapCut (`cat:"ai"`).

| Product (id) | Packs and prices (IQD) | Picture |
|---|---|---|
| Marvel Rivals Coins (`marvel-rivals`) | 500 = 10,000; 1,000 = 15,000; 2,180 = 26,000 | Official pictures from the owner. Inside `index.html` as `MR_IMG`, 440 px, 13 to 19 KB each |
| Dead by Daylight Auric Cells (`dbd-auric-cells`) | 500 = 9,000; 1,100 = 14,000; 2,250 = 23,000 | Official pictures from the owner. Separate files `dbd-auric-500.jpg`, `-1100.jpg`, `-2250.jpg`. The 1,100 one was made wide from the owner's tall picture |
| Rocket League Credits (`rocket-league-credits`) | 500 = 6,000; 1,100 = 11,000; 3,000 = 21,000 | The owner gave one official picture. The Fortnite chat added the amount text to make 3 pictures. Files `rocket-league-500.jpg`, `-1100.jpg`, `-3000.jpg` |
| Rainbow Six Siege Membership (`r6-membership`) | 1 month = 13,000 | Official picture from the owner. File `r6-membership.jpg` |
| CapCut Pro (`capcut-pro`) | 1 month = 5,000; 3 months = 13,000; 6 months = 25,000; 1 year = 35,000 | The owner's own picture, made small (400 px, 9 KB). File `capcut-pro.jpg` |

   - Each new description says "for your personal account" and that the shop messages the customer after the order. CapCut says it is a new account with email and password.
   - Pictures are separate files for Dead by Daylight, Rocket League, R6 Membership and CapCut. The owner said "if it is better as a separate file, send it separate, your choice". The Fortnite chat chose separate files because the 7 pictures would add about 190 KB to every visit. Marvel Rivals is inside `index.html` because the owner asked for it. This differs from rule 8 above.
3. **No gold note label on Super Duolingo and CapCut Pro.** The whole label (star and words) is hidden. The list is `noStarFor(p)` in `index.html`: `super-duolingo` and `capcut-pro`. It is by id, so it works with the saved catalog. Other products keep their labels.
4. **Lighter game pictures (Microsoft and Steam).** `smallImg` asks for 440x248 at quality 72 (tall ones 340x510). `medImg` gives 680x383 at quality 78 to the open product window and the big slider. No animation was changed. The owner said clearly: do not change any animation.
5. **Link picture (`share.jpg`).** The words "Netflix · AI · VPN" were removed. It now says "Game Pass · Xbox Games · Subscriptions · Gift Cards · Top-ups". The address in the meta tags is `share.jpg?v=4` (4 places). Facebook keeps old pictures, so raise the number again after any new change, and use the Facebook Sharing Debugger to refresh.
6. **Small replacement pictures** for `bf1`, `bf4`, `bf5`, `bf2042`, `bf6` and `fc27` (400 px, 22 to 31 KB). The owner had deleted the big ones. Nothing in the shop uses these files.

## Speed test of the live site (28 Dec 2026, before the changes above)
Emulated iPhone on slow 4G with a slow CPU: first content 1.7 s, main content 4.8 s, page loaded 6.4 s, about 1.1 s of frozen screen from scripts. The page has about 2,400 elements, 427 products drawn at once, a page 13,000 px tall, and about 92 animations. About 430 pictures come from Microsoft and Steam servers. The Kurdish font is 121 KB. Cloudflare already sends Brotli. Nothing failed.
- Done: lighter Microsoft and Steam pictures (item 4).
- Not done: drawing the products in chunks with a "show more" button (the biggest remaining gain). The owner has not said yes.
- The owner said no to changing animations.

## Fortnite offer videos (not part of the website)
The owner posts these in a Messenger group and in Facebook stories. Rules the owner set:
- Name shown: ARI ABDULLA. The first frame shows all the characters, "OFFERS TODAY", and the name. The ending says «بۆ کڕین نامە بنێرە بۆ» and ARI ABDULLA (send a message, never call).
- Use the official Fortnite spelling. Characters face the camera, centred. Music is original (no copyright).
- Show one price per bundle or per character. Never show a price for something the owner did not ask for. Show items bought separately as separate offers.
- End date = the shop's `outDate` plus 1 day (Iraq time). The shop is `https://fortnite-api.com/v2/shop`. The site fortnite.com itself cannot be fetched.
- **Price rule from V-Bucks to dinar** (the owner corrected this on 28 Dec):

| V-Bucks | Dinar |
|---|---|
| up to 1,000 | 3,000 |
| 1,200 to 1,600 | 5,000 |
| 1,800 to 2,600 | 7,000 |
| 2,700 and more | 10,000 |

  Examples: 1,600 = 5,000 (not 7,000); Sora 1,800 = 7,000; bundles of 2,200 or 2,400 = 7,000; bundles of 3,000, 3,400 and 4,500 = 10,000. This matches the shop tiers in `data.js` (`fortniteShop`: up to 800, 1,600, 2,400).
- Style: winter snow design with a countdown ribbon. The last video says "4 DAYS UNTIL NEW YEAR", has fireworks, and makes two files: high quality (1440x1800, 84 MB) and standard (1080x1350, 35 MB). Send the standard one in chats. The owner asked for much higher quality.
- Latest video (28 Dec): 16 scenes. Lord of the Rings, Street Fighter, Kingdom Hearts, Madison Beer, Jumanji lockers, Winterfest, Murder Drones and Fit Check characters. The owner removed the Lord of the Rings, Kingdom Hearts and Murder Drones bundles. Gear-only bundles and sidekick offers were left out.
- "Tifu bundle" was never found in the shop. "Bells of Winter" is called Belles of Winter Bundle in the shop (1,800, ended 27 Dec).

## What the owner liked and did not like
- Liked: official game pictures (Marvel Rivals, Dead by Daylight, Rocket League, R6 Membership), small pictures, the tabs, one file to upload when possible, short English.
- Did not like: the Marvel picture the Fortnite chat drew itself (use official pictures); pictures cut off on a phone; the card showing a bigger pack than the "from" price; the gold label on Super Duolingo and CapCut; a heavy site; a messy first video frame with overlapping characters.
- Asked for: clear "which files to upload", checking that the site stays light, no animation changes.
- Do not make up a picture or a benefit. Ask for the official picture instead.

## Not finished, and things to check
1. **CapCut Pro benefits were written from general knowledge:** Pro effects, filters, transitions and fonts; AI tools (auto captions, background removal); export up to 4K; cloud storage. The owner has not confirmed them. Rule 9 says check they are true. The text also says "features can change a little with the app version".
2. **R6 Membership has no benefit list,** because the owner did not give one. Ask before adding any.
3. The delivery text for Marvel Rivals, Dead by Daylight and Rocket League says "after you order we message you". This is an assumption. Confirm how the owner really delivers these.
4. Done on 28 Dec: the new products and their picture lists are in `data.js`. The tabs code (`groupPickers`) and `noStarFor` stay only in `index.html`, because Store Manager does not need them.
5. The shop description meta tag still names Netflix, AI and VPN in Kurdish. The owner asked only about the link picture. Ask before changing it.
6. `manifest.webmanifest`: see item 3 in "Still to do".
7. Ideas the owner has not answered: "show more" for long sections; moving the separate product pictures into `index.html`, or the Marvel pictures out of it.
8. The Fortnite live item shop (`fortniteShop.enabled`) is still `false`. It was not touched.

---

# Added by the design and PlayStation chat (28 Dec 2026)

Checked on 28 Dec at 4:29 PM: GitHub and the live site had everything here except item 6 (text only button), which was sent after that.

## Website changes
1. **Cleaner look, less like AI** (CSS block "Cleaner look, 28 Dec 2026" in `index.html`): plain trust list, best sellers as one list, no star or box on note labels, no platform badge except on Xbox and PC games.
2. **Section titles** have one slanted colour line. The "هەمووی ببینە" button is white text on the same dark button as the arrows, with no small arrow in it.
3. **PlayStation Plus section** (`psplus`) with two products: `psplus-ps4` and `psplus-ps5`. Pictures: `psplus-ps4.jpg` and `psplus-ps5.jpg`.
   - `plans` makes the row of plan tabs (Essential, Extra, Deluxe, Premium). Each option name is "Plan · months". A new option added in Store Manager, like `Extra · 6 Months`, goes under the right plan (`planOf`, `planMonths`).
   - The product text (`PS_HOW`) says how the customer gets it: we give an account with instructions, the customer activates it, and it works on their own account. It can be edited in Store Manager. The benefits of each plan (`PS_DESC`) are saved inside the options and cannot be edited there.
   - Store discounts and Cloud saves were removed from the benefits, because they do not work on another account. Game Trials and Cloud Streaming say "on the account we give you". Cloud Streaming on the customer's own account was not confirmed.
   - Prices in dinar:

| Plan | PS4: 1 / 3 / 12 months | PS5: 1 / 3 / 12 months |
|---|---|---|
| Essential | 6,000 / 12,000 / none | 15,000 / 25,000 / none |
| Extra | 10,000 / 15,000 / none | 17,000 / 30,000 / none |
| Deluxe | 12,000 / 17,000 / 35,000 | 19,000 / 35,000 / 65,000 |
| Premium | 15,000 / 25,000 / 50,000 | 21,000 / 47,000 / 125,000 |

4. **Section icons** come from `SEC_LOGO` and `secIc(key)` in `index.html`: Xbox logo (Game Pass), PlayStation logo, robot (AI), Xbox controller (Xbox Games), DLC with a chest (Game Currency & DLC). The menu and the big section banner use the same icons. For these 5 sections, the icon chosen in Store Manager does not show. The chest shape is from game-icons.net (CC BY 3.0), so keep the credit comment in the code.
5. **Section banner on phones:** the icon is beside the product count, so the title does not cover it.
6. **"دەربارەی ئێمە" button in the menu:** blank with a thin grey line, text only. It has no logo, because the logo is already at the top of the menu.
7. **Korek and Asia:** the text says the price is a bit higher when paying with them.
8. **Santa icon** for "Add to Home Screen" on Android and iPhone until 10 January.

## What the owner liked and did not like
- Liked: the slanted colour line, solid icons with real logos, the chest with DLC, the blank button with a thin line, small buttons drawn inside the controller.
- Did not like: the logo shown twice in the menu, the same icon on three sections, a controller that is not accurate, coins next to the DLC chest, white prices (keep them green), hiding the arrow buttons, changing product pictures.
- When changing an icon or a name, change it **everywhere** it shows (menu, banner, cards), not only in one place.
- Section names must be in Kurdish, not English.

## Prices set by the owner in the evening of 28 Dec (one-time update 23)
- iTunes: $10 = 22,000; $15 = 31,000; $25 = 49,500; $50 = 95,000; $100 = 185,000; $200 = 368,000. The old $2 and $5 cards were taken out, because they were not in the owner's new list.
- Shahid VIP: 1 month = 7,000; 3 months = 18,000.
- Xbox Gift Card: $1 = 3,000. The other amounts did not change.
- The TikTok button is in the "ئاگادار بە" box, next to Facebook and Messenger.
- One-time update 24 moved the VPN products. They sit right after Snapchat, because the home page shows only the first 14 products of a section (`ROW_MAX`). Discord, Telegram and Windows are now under "See all".

## Cascadeur (added 29 Dec 2026)
- `cascadeur` in AI & More, after Gemini: 14 days, 200 credits, 10,000. The logo came from the owner: `cascadeur.jpg` (440 px).
- To confirm with the owner: how it is delivered, and which plan it is. Cascadeur itself offers a free 14-day trial (Pro and Teams), and its trial licence is not for commercial work. The site text does not say that commercial use is allowed.

## Tripo 3D (added 29 Dec 2026)
- `tripo-3d` in AI & More, after Cascadeur: 200 credits, 10,000. The logo came from the owner: `tripo.jpg` (440 px).
- To confirm with the owner: how it is delivered and which plan it is. Tripo's own free plan also gives 200 credits a month, and it limits downloads. The site text does not promise commercial use, private models or a file type.
- The owner is worried about the size of `index.html`. New product pictures must be separate .jpg files, not put inside the code.

## Pictures out of the code (29 Dec 2026)
- The last 9 pictures inside `index.html` and `data.js` are separate files now (Marvel coins, Duolingo, R6 Credits, Minecraft Realms, Xbox Gamertag). There are no product pictures inside the code any more; keep it that way.
- The owner's online saved catalog is from 1 Dec 2026 (36 products). It also has 7 old pictures (about 460 KB) that newer files replace. Since 29 Dec the shop skips them (`neededImages` in `index.html`) and downloads only saved pictures it really shows. `catalog.js` (Store Manager) still loads all pictures on purpose, so it can delete unused ones when the owner saves.
- Every product outside Xbox Games must have a **square** picture (no `wide:true`), or its card is half empty next to the others. Dead by Daylight, Rocket League and R6 Membership got square pictures (`...-sq.jpg`) made from the same official art, because the owner did not like the wide ones.

## Visitors page (improved 29 Dec 2026)
- `stats/dYYYYMMDD` now also has `g` (days since the browser's last visit, `n` = new) and `act` (people who tapped, scrolled or typed). They are written in separate requests, so the main count keeps working if the Firestore rule refuses them.
- "Last 7 days" shows different people after 7 full days of `g`, "Last 30 days" after 30. Before that it shows daily visits added together.
- The owner is not counted: `admin.js` sets `svc_owner` in the browser after login.
- When `admin.js` changes, raise the number in `admin.js?v=...` in `admin.html` (Cloudflare keeps it for 4 hours).

## Price change (30 Dec 2026, one-time update 29)
- Claude Pro Shared (1 month) = 15,000 (was 10,000). Private stays 32,000.

## TikTok Coins (added 1 Jan 2027, one-time update 30)
- Section `gift` is now "گیفت کارت و کۆینی سۆشیال میدیا" (the owner wants "کۆین" in Kurdish in the section name, one-time update 31).
- The owner removed the yellow line "بۆ ئەکاونتی خۆت" under the product name. Do not add it back.
- `tiktok-coins`, with tabs for the amounts (`picker:true`, set in `data.js` itself). `noBest:true` hides the "Best value" label. An amount added in Store Manager takes its number from its name (`amtOf`).
- Prices: 300 = 7,000; 500 = 10,000; 1,000 = 18,500; 3,500 = 60,000; 5,000 = 89,000; 10,000 = 175,000. The owner kept 89,000 after being told it costs more per coin than the 3,500 pack.
- Picture from the owner: `tiktok-coins.jpg` (separate file).
- The text says the Coins go to the customer's own account, and that TikTok requires age 18 or older. How the shop delivers them was not said. Never ask customers for passwords in the site text.

## Best sellers list (changed 1 Jan 2027)
- `renderBest` in `index.html` sorts by `sold`, then swaps two places with the owner's picks (`SWAP`): `shahid` shows `capcut-pro`, and `spotify` shows `snapchat-plus`. Surfshark is no longer in this list.
- To change this list, edit `SWAP`. No Store Manager update is needed.
