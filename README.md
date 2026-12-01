# Siddesh & Sandhya · Wedding Invitation — Saptapadi edition

The second version of the invitation website. Guests still see the sealed
sage-green card held by an ivory band — but when they break the seal, the
flaps open onto a dark, ember-lit stage and the **seven pheras play like a
short film** before the card appears:

1. A title card — *सप्तपदी · The Seven Sacred Vows*.
2. Each phera, one by one: a gold drawing that draws itself inside a slowly
   turning mandala (wheat, mountains, kalash, lotus, tree of life, sun & moon,
   a pair of swans), the vow in Sanskrit with a plain-letter reading, and its
   meaning appearing word by word like film subtitles. Two golden sparks —
   the couple — circle the mandala once per phera, and one of seven diyas at
   the bottom lights up.
3. A closing line — *“With these seven steps, we become companions for life”* —
   then a golden flash, and the invitation card reveals with falling petals.

Guests are never trapped in the film:
- **Tap anywhere** (or press Enter / →) to move to the next vow.
- **Skip to invitation** is always in the bottom bar.
- A soft temple-bell rings on each phera — it is synthesised in the browser
  (no audio file), and the small bell button mutes it.
- Phones with **reduced motion** turned on get calm fades instead.
- At the end of the card there is a **“Watch the seven pheras again”** button.
- If JavaScript fails for any reason, guests fall straight through to the card.

Everything from the first version still works: the countdown, the celebrations
with maps, Save-the-date (Google Calendar + .ics), personal `?to=` links and
the `#make-links` link maker, the optional couple photo and music.

It is plain HTML, CSS and JavaScript with no build tools, so any static host
can serve it.

```
render.yaml      Render settings (static site) — service name: siddesh-sandhya-saptapadi
build.sh         fixes the WhatsApp preview-image address during the Render build
public/          the website itself; this folder gets published
  index.html     ALL the wording guests read lives here (vow wording lives in assets/app.js)
  og-image.jpg   picture shown when the link is pasted into WhatsApp
  assets/        styles, script, artwork, fonts
```

## Put it online with Render (as a second site, alongside the first)

1. Upload `render.yaml`, `build.sh`, `README.md` and the `public` folder to a
   **new GitHub repository** (keep the old one as it is). They must be at the
   top level, not inside another folder.
2. In Render: **New → Static Site**, pick the new repository, and enter:
   - **Root Directory:** leave empty
   - **Build Command:** `sh build.sh`
   - **Publish Directory:** `public`
3. Click **Create Static Site**. The name you choose becomes the link, e.g.
   `siddesh-weds-sandhya-pheras.onrender.com`.

Both invitations stay online; share whichever link you prefer.

## Changing the vows' wording

Open `public/assets/app.js` and find `PHERAS` near the top of the Saptapadi
section. Each of the seven entries has:
- `dev` / `en` — the small label (e.g. `पहला फेरा` / `The First Vow`)
- `title` — the vow's name (e.g. `For Nourishment`)
- `sans` / `tr` — the Sanskrit line and its plain-letter reading
- `mean` — the meaning shown like subtitles

Timing lives just below in `const T = …` (milliseconds per scene).

## Changing wedding details (all in `public/index.html`)

- **A celebration's time.** Search for the celebration's name, e.g. `Mehendi`. In its block:
  - replace `<span class="tba">Time to be announced</span>` with the time, e.g. `6:30 p.m.`
  - add the same time to the `<li ...>` line as `data-time="18:30"` (24-hour, IST), so it appears in calendar files
- **A celebration's venue.** In the same block, change the text after `<dt>Where</dt>`, the small grey line under the name (`ev-sub`), and `data-venue="..."`. To add a map button, copy the `<a class="map" ...>` line from the Wedding block and change the place in its link.
- **Muhurtham / countdown.** `data-target="2027-02-25T11:35:00+05:30"` on the countdown, plus the visible date and time text.

## Couple photo

Save a photo as `public/assets/couple.jpg` (portrait works best, around
800 × 1000 pixels) and upload it. It appears automatically at the top of the
card in an arched frame. Nothing else needs changing.

## Music

Put an mp3 in `public/assets/` and set `const MUSIC = 'assets/music.mp3';` at
the top of `public/assets/app.js`. It fades in when the card opens, and a
small button appears to pause it. (The pheras' bell is separate and needs no
file.)

## Personal links for each guest

Add `?to=` and a name to the address, and the cover greets that guest by name:

`https://your-site.onrender.com/?to=Ravi%20Mama%20%26%20Family`

To make these without typing codes, open
`https://your-site.onrender.com/#make-links`, type a name, and copy the link
or send it straight to WhatsApp.

## Good to know

- All dates and times are Indian Standard Time, so guests abroad see the correct countdown.
- In the last ten days, the next celebrations get an "Up next" tag, and "Today" on the day. Past ones fade. After the muhurtham, the countdown becomes a thank-you message.
- The Devanagari lines (सप्तपदी, the mantras, the फेरा labels) use the guest's
  phone's own Indic fonts, which every Android and iPhone ships with.
- Fonts (Cormorant Garamond, Great Vibes) are self-hosted under the SIL Open Font License.
