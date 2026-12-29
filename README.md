# Skylight Gala Night

![Skylight Gala Night](public/share.jpg)

**Live site: https://skylight-gala.vercel.app**

A one-page site for a rooftop New Year party at Urban Brew & Bistro, Kishorganj, on 31 December 2026. Guests scroll through the night, fill in a ticket, and book over WhatsApp or by phone.

ছাদের থার্টিফার্স্ট নাইট পার্টির জন্য বানানো একটা অস্থায়ী ওয়েবসাইট। বুকিং হয় WhatsApp বা কলে।

## The event

| | |
| --- | --- |
| When | Thursday, 31 December 2026, 8:00 PM to 1:00 AM |
| Where | Urban Brew & Bistro (rooftop), Eshakha Road, Kishorganj |
| Slots | 30 |
| Price | 550 taka per person, food included |
| Extra fireworks | 1 more for every 100 taka |
| Food | 1 barbecue chicken leg piece, 2 stick tikka kababs, 2 shahi parathas, 3 mayo dips, 1 mint lemonade |
| The night | Live music, barbecue, countdown, fireworks |

## What the site does

- Tells the story of the night through scroll animation, with separate layouts for phones and computers.
- Draws live fireworks, and a fuse down the left edge that burns as you scroll.
- Works out the total on the ticket and opens WhatsApp with the booking message already written.
- Keeps a WhatsApp and call button in reach, which lands in the contact section at the end.
- Plays sound effects made in the browser. They stay off until the visitor turns them on.
- Shows a calmer version to visitors who ask their device for less motion.

There is no server or database. Bookings arrive as WhatsApp messages and calls, and payment is by bKash.

## Run it

Needs [Node.js](https://nodejs.org) (built with version 24).

```bash
npm install
npm run dev
```

`npm run build` checks the code and puts the finished site in `dist/`.

## Change it

Almost everything is in [`src/content/site.ts`](src/content/site.ts):

| Setting | What it does |
| --- | --- |
| `slotsLeft` | The number of slots shown on the first screen. Change it by hand as bookings come in. |
| `soldOut` | Set to `true` to close booking. The call buttons stay. |
| `ticketPrice`, `fireworkPrice` | Prices used for the total. |
| `contacts`, `bkash` | Phone, WhatsApp and bKash numbers. |
| `text` | All the wording on the page. |

Photos and videos are listed in [`src/content/media.ts`](src/content/media.ts). After replacing one, run `npm run media`. The original stock clips are too large to keep here, so download them again from the links in [CREDITS.md](CREDITS.md) before rebuilding those videos. The finished versions are already in `public/media`.

Pushing to this repository does not update the live site. It is published to Vercel separately.

## Built with

[Vite](https://vite.dev), TypeScript, [GSAP](https://gsap.com), [Lenis](https://lenis.darkroom.engineering), Canvas 2D and the Web Audio API.

## Credits

Venue and food photos were supplied by the organiser. The demo videos are from Pexels. Details are in [CREDITS.md](CREDITS.md).
