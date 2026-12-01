# Siddesh & Sandhya · Wedding Invitation — Saptapadi edition

The second version of the invitation website. Guests still see the sealed
sage-green card held by an ivory band — but when they break the seal, the
flaps open onto a dark, ember-lit stage and the **seven pheras play like a
short film** before the card appears:

1. A title card — *Saptapadi · The Seven Sacred Vows*.
2. Each phera, one by one, entirely in English: a gold drawing that draws
   itself inside a slowly turning mandala (wheat, mountains, kalash, lotus,
   tree of life, sun & moon, a pair of swans), the vow's name, and its
   meaning appearing word by word like film subtitles. Two golden sparks —
   the couple — circle the mandala once per phera, and one of seven diyas at
   the bottom lights up.
3. A closing line — *“With these seven steps, we become companions for life”* —
   then a golden flash, and the invitation card reveals with falling petals.

Guests are never trapped in the film:
- **Tap anywhere** (or press Enter / →) to move to the next vow.
- **Skip to invitation** is always in the bottom bar.
- Each vow's **English meaning is read aloud** as it appears — your own
  recordings if you add them, otherwise the guest's phone reads it in its own
  voice, and the scene waits for the reading to finish. The small speaker
  button mutes it. (No bell sounds.)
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
- `en` — the small label (e.g. `The First Vow`)
- `title` — the vow's name (e.g. `For Nourishment`)
- `mean` — the meaning, shown like subtitles and read aloud by the voice

Timing lives just below in `const T = …` (milliseconds per scene).

## The voice of the pheras

As each vow appears, its English meaning is read aloud. Two ways, checked in
this order:

1. **Your own recordings (most beautiful).** Record the seven vows — a
   family elder, your priest, or the two of you — and save them as:
   `public/assets/vows/phera-1.mp3` … `phera-7.mp3`, plus an optional
   `finale.mp3` for the closing line. If these files exist they are played
   automatically, and each phera waits for its recording to finish before
   moving on, so even a long, unhurried reading or chant fits.
2. **The phone's own voice (automatic fallback).** With no recordings, the
   guest's phone reads the vow's meaning in its own English voice (an
   Indian-English voice where the phone has one), and the scene waits for
   the reading to end before moving to the next phera.

The speaker button under the top bar mutes the voice either way, and tapping
ahead to the next phera stops the current reading cleanly.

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
small button appears to pause it. (The pheras' voice is separate — see "The
voice of the pheras" above.)

## Personal links for each guest

Add `?to=` and a name to the address, and the cover greets that guest by name:

`https://your-site.onrender.com/?to=Ravi%20Mama%20%26%20Family`

To make these without typing codes, open
`https://your-site.onrender.com/#make-links`, type a name, and copy the link
or send it straight to WhatsApp.

## Good to know

- All dates and times are Indian Standard Time, so guests abroad see the correct countdown.
- In the last ten days, the next celebrations get an "Up next" tag, and "Today" on the day. Past ones fade. After the muhurtham, the countdown becomes a thank-you message.
- Fonts (Cormorant Garamond, Great Vibes) are self-hosted under the SIL Open Font License.
