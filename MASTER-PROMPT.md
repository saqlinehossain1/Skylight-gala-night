# Master prompt: Skylight Gala Night website

Build the complete Skylight Gala Night website in this folder, from an empty project to a tested production build. Work through all the phases without stopping between them. The event is on 31 December 2026, so a finished, reliable page tonight beats an ambitious one that is late.

You may download the Pexels files listed in section 6 and install the npm packages this needs. Ask me before you publish the site anywhere.

## 1. The goal

A one-page, front-end-only website for a 30-seat rooftop New Year party. A visitor should feel the night, see what 550 taka includes, choose guests and fireworks, and land in WhatsApp with the booking message already written.

Most visitors will open it on a phone from a WhatsApp or Facebook link. Design the phone version first and give it its own layout and motion. Then design the computer version as the fuller cinematic one.

No backend, no login, no online payment, no database.

## 2. Facts (use exactly these, invent nothing)

| Item | Value |
|---|---|
| Name | Skylight Gala Night |
| Date and time | Thursday, 31 December 2026, 8:00 PM to 1:00 AM (Asia/Dhaka, UTC+6) |
| Venue | Urban Brew & Bistro (rooftop), Eshakha Road, Kishorganj |
| Apple Maps | https://maps.apple/p/b5jh-zRddmxkt7 |
| Google Maps, for Android | https://www.google.com/maps/search/?api=1&query=24.433846,90.782219 |
| Seats | Only 30 guests |
| Dress code | None |
| Programme | Live barbecue, live music, fireworks, New Year celebration |
| Ticket | 550 taka per person, food included |
| Add-on | Fireworks, 100 taka each, any quantity |
| Payment | bKash only: 01998959048 |
| Boys: call and WhatsApp | 01794240776 (`tel:+8801794240776`, `https://wa.me/8801794240776`) |
| Girls: call and WhatsApp | 01998959048 (`tel:+8801998959048`, `https://wa.me/8801998959048`) |
| Other booking route | In person through Urban Brew & Bistro |

Food in every ticket: 2 leg piece chicken barbecue, 2 shahi paratha, 1 soft drink, 3 mayo dips (regular, chili, burhani-style salad dip), 1 dessert (to be announced).

Content rules:
- Do not mention Nagad.
- Do not invent performer names, a minute-by-minute schedule, reviews, sponsors, or a live "seats left" number. The only clock times on the site are 8:00 PM, 12:00 midnight and 1:00 AM.
- Write "Happy New Year" or "হ্যাপি নিউ ইয়ার". Never "শুভ নববর্ষ", which means Pohela Boishakh.
- Main language is simple English, with short Bangla lines where they add warmth. Keep all text in one content file so I can edit it.

## 3. Skills to use

My UI/UX skills are installed in other projects, so they will not appear in your skill list here. Read each `SKILL.md` directly from the path, at the phase where it applies. If two disagree, this prompt wins, then `frontend-design`.

Under `D:\Projects\digitalportfolio\.claude\skills\`:
- Before designing: `frontend-design`, `tastemaker`, `ui-ux-pro-max`, `better-typography`, `better-colors`, `better-layout`
- Before animating: `choreograph`, `motion-system`, `emil-design-eng`, `better-motion`, `gestures`
- Before the phone pass: `mobile-native`, `viewport-audit`
- Before finishing: `improve-animations`, `core-web-vitals`, `fix-layout-shift`, `better-accessibility`

Under `D:\Projects\ishakhan project\.claude\skills\`:
- `visual-hierarchy`, `form-design`, `better-writing`, then `break-ui` and `interface-review` for the final check

Skip the ones about dashboards, research or product strategy. They do not apply.

## 4. Creative direction

**The idea: one scroll is one night.** The visitor arrives outside Urban Brew & Bistro at 8:00 PM and sees its glowing roofline under a dark sky. Scrolling takes them up onto the rooftop, past the grill and the music, and sets off the fireworks at 12:00. The page then settles into the ticket.

**The look comes from the real place.** Two things in my photos make this venue recognisable, so build the design from them:
- **The glowing roofline.** Warm LED strips trace the edge of the roof. Use this glowing line as the main graphic device: it draws itself in the opening, runs down the page as the scroll progress, frames the pictures, and outlines the ticket.
- **The wall mural.** Hot pink wall, turquoise car, red and yellow sunburst, bold hand-painted lettering. Use its colours and sunburst shape for headlines, labels and fireworks.

It should feel local, painted and electric, unlike a generic black-and-gold gala template.

- Colours, as starting points to correct by sampling the photos: night `#04121A` (the sky in the roofline photo, so picture and page join without an edge), paper `#FFF1DC`, mural pink `#FF5C8A`, turquoise `#23B5B5`, LED amber `#FFB02E`, sign red `#F2331F`. Night leads, paper carries text, pink is the main action, and amber belongs only to light. Check contrast on every pair.
- Type: Anek Latin and Anek Bangla (Google Fonts, self-hosted). They are one design across both scripts and have a width axis, so headlines can go very wide or very narrow. Use the heaviest weights for headlines and regular for text.
- Avoid: purple-blue gradients, glass cards, glow on every box (keep it for the LED line), tiny all-caps labels, emoji as icons, rows of identical cards, and fade-up on every element.

## 5. The scroll story

A fixed sky layer sits behind the whole page and changes with scroll: the blue-black of the roofline photo, then deeper night with stars, then the midnight flash, then calm night with drifting smoke. The LED line runs down the side as progress and lights up as each scene arrives.

| Scene | What it shows | Computer | Phone |
|---|---|---|---|
| 1. Arrival (opening) | Venue photo V1 with name, date, "Only 30 seats", "Food included", 550 taka, Book button, countdown | V1 full width, headline in its empty dark sky. An SVG line traces the real LED roofline and switches on, then the sign flickers alive. Pointer shifts the depth slightly. On scroll the camera moves up toward the roof. | V1 anchored to the bottom and cropped around the lit roof and sign, with the sky extended upward in the same colour for the text. Same LED drawing, shorter camera move. Book button visible without scrolling. |
| 2. The rooftop | V4, V3 and V2 crops with stock rooftop photos, and what the night is | Pinned. Photos spread out from a stack as you scroll, over a slowly turning mural sunburst. | Swipeable photo row with snap. Not pinned. |
| 3. Live barbecue | Grill video and rising embers | Pinned. The video grows from a label-shaped window to full screen. | Same growth over a shorter distance. Fewer embers. |
| 4. Your plate | Everything in the 550 taka | Pinned. Leg pieces, parathas, dips and drink arrive one by one and assemble into the full meal, with the count beside each. | Items stack as sticky cards, each covering the last. |
| 5. Live music | Singer video | Headline letters react like a sound wave as you scroll. | Same, with fewer moving letters. |
| 6. Midnight (the peak) | 10 to 1, then "Happy New Year" | Pinned. Scroll drives the count. At 12:00 the screen flashes softly and canvas fireworks fill the sky. | Same sequence, shorter pin, fewer particles. |
| 7. Your ticket | Booking | Not pinned. Nothing moves unless the visitor acts. | Same, full width. |
| 8. Find us | Map buttons, call buttons, bKash, footer | Simple entrance only. | Same. |

Scene 6 is the one big moment. Keep the other scenes calmer so it lands.

**Signature interaction:** in the ticket section, each firework the visitor adds launches a real firework in the sky behind the ticket, in a new colour. Tapping the sky in scene 6 also launches one.

Motion rules:
- Animate only `transform` and `opacity`, plus the draw-on of the LED line. Make its glow a second, wider, see-through stroke, not a filter. No scroll-driven blur, shadow or layout changes.
- Never trap the scroll. No pin longer than about 1.5 screens on a phone or 2.5 on a computer.
- Use native scrolling on phones. Smooth scrolling (Lenis) is for computers with a mouse only.
- Do not scrub video with scroll, because it stutters on phones. Videos loop, and scroll moves their frame.
- With `prefers-reduced-motion`, there are no pins, flash, particles or autoplay, and every scene still reads as a finished static layout.
- All text is in the HTML and readable if JavaScript fails.
- The midnight flash happens once per pass, with no strobing.

## 6. Pictures and video

### Venue photos (use these first)

They are in `urban brew bistro/`, inside the project folder. Keep the originals untouched and write processed copies elsewhere.

| ID | File starts with | What it is | Use |
|---|---|---|---|
| V1 | `622802274` | 2048x1536. Building at night, LED roofline, lit red sign, large empty sky | Opening scene and the share image. The most important picture on the site. |
| V2 | `642376309` | 1536x2048. Blue drink on the rooftop by day, sign and gold-legged tables behind | Crop the left side: sign, tables and railing, without the drink. Darken it to suit the night. |
| V3 | `658869105` | 720x960. Burger held in front of the mural at dusk | Crop the mural above the burger. It is small, so show it small or use it as a colour and shape reference. |
| V4 | `661220518` | 1536x2048. Burger beside the glowing red sign and rope lights | Crop the top 780 px or so: sign, rope lights and street glow, without the burger. Strong for scenes 2 and 8. |
| V5 | `841099915` | 1086x1448. Dumplings by a rainy window, mural and bulbs outside | Do not use the full photo. A small mural crop at most. |

Rules for them:
- **Never show the burger, dumplings or blue drink as part of the ticket.** They are not in the 550 taka meal, and guests would expect them.
- No rain or lightning on the site. It is an open rooftop party.
- Colour, light and crop changes are fine. Do not add objects, crowds or decorations to a venue photo. The animated LED line and fireworks are clearly graphics, so they are fine.
- Only V1 to V5 crops may be described as the venue. Stock pictures get no caption that suggests they show it.

### Demo pictures that I will replace later

I will send more real photos later. Make swapping them easy:
- Every picture and video on the site is a named slot in one file, `src/content/media.ts`: slot name, source file, phone crop, computer crop, alt text, and `status` (`venue`, `stock` or `demo`).
- Slots: `hero`, `rooftop-1` to `rooftop-4`, `bbq-video`, `plate-chicken`, `plate-paratha`, `plate-dips`, `plate-drink`, `plate-dessert`, `music-video`, `midnight-video`, `celebration`, `find-us`, `share-image`.
- One command, `npm run media`, rebuilds all sizes from the source files.
- New photos will arrive in `photos/venue/`. Replacing one must mean changing only its slot, with no layout or animation work.
- Every slot must look finished on launch day. Use good stock, never a grey box or the word "placeholder" on the page.
- Finish with `MEDIA-TODO.md`: which slots still use demo pictures, and what photo would suit each (subject, upright or wide, minimum size).

### Stock pictures and video

All from Pexels (free to use, no credit required; checked at pexels.com/license). I shortlisted these from thumbnails, so watch each clip at full size before using it, and replace any that disappoints.

Videos (`https://www.pexels.com/video/<id>/`):
- Fireworks, wide: `17735952` gold burst, `34767792` red burst, `18686281` falling gold sparks
- Fireworks, vertical: `10228856` magenta, `34588518` falling embers
- Sparkler in the dark, vertical: `19492425`
- Barbecue: `34355143` chicken over embers, vertical and dark (first choice), `30044486` tandoori leg on a dark grill, `3920746` smoky grill
- Music: `36926097` singer in a cosy café, `16112308` acoustic guitar in red light, `4142302` acoustic guitar in blue light
- Celebration: `7685044` woman with a sparkler under string lights, `8811045` friends with sparklers

Photos (`https://www.pexels.com/photo/<id>/`):
- Rooftop bulbs, to fill `rooftop-3` and `rooftop-4`: `4881657`, `40615472`, `13635149`
- Chicken legs: `41076598` on a wooden board (first choice), `36895285`; grill at night: `35382694`
- Paratha: `39833413`, `39901232`
- Dips: `1435901` (three cups)
- Soft drink, no brand visible: `8879626`, `8879611`

Dessert is undecided, so draw a small wrapped-gift illustration labelled "Dessert: surprise" and use no dessert photo. Do not use Dhaka skyline pictures; the venue is in Kishorganj.

Processing: convert photos to AVIF and WebP at several widths. With ffmpeg, cut each clip to a 5 to 8 second loop with no sound, 720p wide and 720x1280 vertical, under about 1.2 MB each, with a poster image. Record source IDs in `CREDITS.md`.

## 7. Booking

1. **Who is booking:** Boys or Girls. This picks which number the WhatsApp and Call buttons use. Do not preselect one.
2. **Name.**
3. **Guests:** minus and plus, 1 to 30.
4. **Fireworks:** minus and plus, from 0, beside the guests.
5. **Total**, updating live: guests x 550 + fireworks x 100. Show the sum, for example "2 guests 1,100 + 3 fireworks 300 = 1,400 taka".
6. **Book on WhatsApp** is the main button. **Call** is second.

The WhatsApp message, URL-encoded:

```
Hi! I want to book Skylight Gala Night (31 December 2026).
Name: {name}
Guests: {guests}
Fireworks: {fireworks}
Total: {total} taka
Please confirm my seat.
```

Then show three short steps: send the message, get your seat confirmed, pay by bKash to 01998959048. Add a "Copy bKash number" button with clear feedback.

If a choice is missing, say what is needed beside that field. On phones, keep a slim bar with the price and Book button at the bottom after the first scene, and hide it while the ticket section is on screen. Both WhatsApp and call links must also exist as plain buttons in "Find us", for people who skip the form.

One config file holds the prices, numbers, dates and a `soldOut` switch. When it is on, booking buttons become "All 30 seats are booked" and only the call buttons stay.

The countdown targets `2026-12-31T20:00:00+06:00`. From then until 1:00 AM it says "Happening now", and after that "Thank you for celebrating with us".

## 8. Technical

- Vite with vanilla TypeScript, GSAP with ScrollTrigger, Lenis for computers, Canvas 2D for fireworks and embers. No React and no 3D library.
- Use `gsap.matchMedia()` so phone, computer and reduced motion are separate, clean setups. Use `svh` units and ignore address-bar resizes so pins do not jump.
- One canvas and one animation loop. Limit pixel ratio to 2, lower the particle count on weak devices, and pause when off screen or when the tab is hidden.
- Load only the first scene up front. Later videos load shortly before they appear, play only while visible, and fall back to posters on data-saver.
- Targets on a mid-range Android phone: first load under 1.5 MB, main content in under 2.5 s on 4G, layout shift under 0.05, smooth scrolling throughout.
- Share preview matters because the link travels by WhatsApp: a 1200x630 image with name, date, venue and price, plus title, description, favicon and theme colour.
- Accessibility: real headings and buttons, visible focus, 44 px touch targets, labelled steppers, total announced to screen readers.

## 9. Phases

1. Read the design skills, open all five venue photos, sample their colours, and write the design tokens.
2. Crop the venue photos, download the stock, and set up the media slots.
3. Build the full page static, phone first, with booking working.
4. Add the scroll story, scene by scene, finishing with midnight.
5. Tune the phone and computer versions separately.
6. Test and fix.

If time gets short, cut in this order: scene 5 letter effect, scene 2 spread, pointer depth. Never cut booking, the plate or midnight.

## 10. Done means

Check these in the built-in browser and show me screenshots:
- 360x800, 390x844, 768x1024, 1440x900 and 1920x1080, with no sideways scroll and nothing cut off
- Fast scrolling down, back up, and a refresh halfway: no broken pins or blank scenes
- Every link checked character by character: both WhatsApp, both call, both maps, bKash copy
- Message and totals correct for 1 guest and 0 fireworks, 4 guests and 7 fireworks, and a Bangla name
- Reduced motion, sold out, and all three countdown states
- No console errors, and `npm run build` passes

Test links by reading their addresses. Do not send any WhatsApp message or place a call.

Finish by telling me what you could not test (such as a real iPhone), then ask whether to publish.
