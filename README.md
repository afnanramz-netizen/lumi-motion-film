# LUMI — *The Art of Getting Away*

A 45-second cinematic UI/UX motion-design film for **LUMI**, a fictional premium travel app, built with
**Remotion + React + TypeScript**. The deliverable is a rendered video — not a website.

> LUMI is a fictional concept product created for this film. Photography depicts real places and is not an endorsement
> (credits in [`CREDITS.md`](CREDITS.md)).

[![LUMI — The Art of Getting Away](out/LUMI-Thumbnail.png)](out/LUMI-Preview-1080p.mp4)

**▶ Watch:** [`out/LUMI-Preview-1080p.mp4`](out/LUMI-Preview-1080p.mp4) (1080p, with sound). The 4K master is attached to the repository's *Releases*.

| Output | File | Spec |
|---|---|---|
| Master | `out/LUMI-Final-4K.mp4` | 3840 × 2160 · 60 fps · 45 s · H.264 (CRF 16, yuv420p, BT.709) · AAC |
| Preview | `out/LUMI-Preview-1080p.mp4` | 1920 × 1080 · 30 fps · 45 s · H.264 · AAC |
| Thumbnail | `out/LUMI-Thumbnail.png` | 3840 × 2160 still (the closing frame) |

## Install

```bash
npm install
```

Node 18+ is required (developed on Node 26). Rendering uses Chrome via Remotion. If Remotion's bundled browser cannot
start on your machine (it could not on the development Mac: `icudtl.dat not found`), `remotion.config.ts` automatically
falls back to an installed **Google Chrome** (`/Applications/Google Chrome.app`). Edit `CHROME` in that file for other paths.

## Preview

```bash
npm run preview          # opens Remotion Studio — scrub the timeline, pick a composition in the sidebar
```

Compositions: `LumiFinal` (4K/60), `LumiPreview` (1080p/30) and one per scene (`Scene01-Intro` … `Scene06-Final`).

## Render

```bash
npm run render:preview   # → out/LUMI-Preview-1080p.mp4   (≈ 5 min)
npm run render:final     # → out/LUMI-Final-4K.mp4        (≈ 20 min on a 10-core Mac)
npm run thumbnail        # → out/LUMI-Thumbnail.png
npm run render:scene -- explore   # one scene only → out/scenes/Scene03-Explore.mp4
                                  #   (intro | reveal | explore | booking | confirm | final)
npm run verify           # ffprobe/ffmpeg QC: codec, resolution, fps, duration, black frames, dropped-layer frames, audio levels
```

Quick look at any moment without rendering video (seconds → PNGs):

```bash
npm run stills -- /tmp/qa 2.6,9.2,14.2,31.6,41.4              # 1080p stills
npm run stills -- /tmp/qa 41.4 --comp=LumiFinal --scale=1      # 4K still
```

`render:preview` / `render:final` are **self-healing**: long browser renders can, very rarely, lose a frame (a phone screen
momentarily paints nothing), so `scripts/render-robust.mjs` renders in 5-second chunks, stitches them losslessly, scans the result
for such frames (`scripts/lib/glitch.mjs`) and re-renders only the affected chunks until the scan is clean. Add
`-- --concurrency=2` for lower memory use. `npm run render:final:simple` / `render:preview:simple` are plain single-pass renders;
run `npm run verify` on their output (it reports *dropped-layer frames*).

## How it works

Everything is a **pure function of time** — no timers, no randomness, no CSS keyframes, no state. `Film.tsx` computes
`t = frame / fps` and every scene/screen derives its look from `t` with `interpolate`, `spring`, and the helpers in
`src/lib/motion.ts`. That is why the 4K/60 master and the 1080p/30 preview are the *same animation*: the design is laid out
once on a 1920 × 1080 canvas and scaled (×2 for 4K), so vector UI stays razor-sharp and photos render at full resolution.

The hero phone is **one continuous shot** across scenes 2–5: a single camera-path function (`phonePose(t)` in
`src/data/timeline.ts`) and a single scripted app demo (`src/data/demo.ts`) drive it, so the finger taps, scrolling,
shared-element photo transitions and the scene boundaries are always in sync.

### Timeline

| Scene | Time | What happens |
|---|---|---|
| 01 Intro | 0 – 5 s | Maldives sunset push-in, LUMI mark + wordmark reveal, "THE ART OF GETTING AWAY." |
| 02 Product reveal | 5 – 12 s | Iris wipe to the light studio; the 3D phone turns to camera, Home screen wakes, floating glass chips |
| 03 Discovery | 12 – 20 s | Explore: search, category filter, scrolling destination cards → Maldives expands into the destination screen |
| 04 Hotel + booking | 20 – 29 s | Featured hotel opens (photo carousel, rooms, amenities) → reservation: dates, guests, room, live total |
| 05 Confirmation | 29 – 37 s | Studio dims to navy; confirmation with ref **LUMI-2048**; "YOUR ESCAPE AWAITS." |
| 06 Finale | 37 – 45 s | Three floating phones, logo reveal, tagline, fade to black |

## Project structure

```
src/
  index.ts  Root.tsx  Film.tsx          entry · compositions · the whole film (scene stack + audio)
  scenes/    IntroScene · ProductRevealScene · ExploreScene · BookingScene · ConfirmationScene · FinalScene
  screens/   HomeScreen · ExploreScreen · DestinationScreen · HotelScreen · BookingScreen · ConfirmationScreen
             AppFlow (the continuous app demo on the hero phone) · ui.tsx (shared app UI bits)
  components/ Smartphone · PhoneFrame (CSS-3D device) · Typography · DestinationCard · Transition
             Icon · LumiLogo · GlassChip · Finger · StudioBackground
  data/      brand.ts · destinations.ts · hotels.ts      ← brand tokens & content
             timeline.ts · demo.ts · audio.ts            ← timing: scenes/camera · app gestures · sound cues
  lib/       motion.ts (easing, springs, smooth curves) · time.tsx · color.ts · fonts.ts
public/  images/ (photography; images/ui/ = in-app copies) · fonts/ · audio/
scripts/ fetch-assets · make-ui-images · setup-fonts · make-audio · stills · render-scene · verify
```

Brand: Ivory `#F6F2EA` · Navy `#101D2B` · Gold `#C6A875` · Sand `#DED2BD` · Charcoal `#222` · White — Cormorant Garamond
(headings) and Manrope (UI). Fonts are bundled locally (OFL) in `public/fonts`.

## Common edits

**Replace an image** — drop a new file over one in `public/images/` keeping the file name (3840 px wide is plenty for 4K),
then run `npm run ui-images` — the phone screens use right-sized 2000 px copies in `public/images/ui/` (full-size photos on every
screen made 4K renders intermittently drop a phone's screen; only the cinematic intro uses the full-resolution file), or point a destination/hotel at a different file in `src/data/destinations.ts` / `hotels.ts`. Use `imagePos`
(CSS `object-position`) to keep the subject framed in tall crops. `npm run assets` re-downloads the licensed originals
listed in `scripts/assets.manifest.json` and rewrites `CREDITS.md` — **update the credits if you change a photo.**

**Change copy, prices, names** — `src/data/brand.ts` (brand name, tagline, closing line, booking ref, disclaimer),
`destinations.ts`, `hotels.ts`. The booking screen computes the total from the room price, number of nights and `TAX_RATE`.

**Modify a screen** — edit the file in `src/screens/`. Each screen is a function of `t` (seconds since the screen appeared)
plus a few driver props (scroll, focus, press…); `AppFlow.tsx` wires them to the demo script.

**Retime the app interaction** — `src/data/demo.ts`: `D` holds every gesture time (taps, flicks, typing, swipes); the finger
indicator and the screen scroll are driven from the same numbers, and `audio.ts` reads the tap/swipe times so the UI sounds
follow automatically.

**Change the duration** — `FILM.duration` in `src/data/timeline.ts` sets the composition length (frames are
`duration × fps`), and the closing fade-out and music fade follow it. Scene windows (`SCENES`), the phone camera path
(`phonePose`) and each scene's internal timings are absolute seconds, so lengthening the film adds hold time at the end
unless you also move those numbers. To stretch a scene, shift the following scenes' times in `timeline.ts` /
`demo.ts` and the matching `start`/`end` values in the scene file. The music bed is 45 s long — change the arrangement in
`scripts/make-audio.mjs` (`DUR`, chord times) and run `npm run audio`.

## Audio

All audio is **original** and generated in code by `scripts/make-audio.mjs` (additive pads, plucks, FM bells, filtered noise,
a small reverb) — no samples and no third-party music, so there is nothing to license. `npm run audio` rewrites
`public/audio/ambient-score.wav` and the `sfx-*.wav` effects deterministically. The cue sheet is `src/data/audio.ts`.

To use your own music instead: put a licensed file in `public/audio/`, change `MUSIC.file` in `src/data/audio.ts`
(keep `musicGain` for the fades), or render silent with `--props='{"audio":false}'`.

## Credits and licences

* Photography — Wikimedia Commons (CC0 / CC BY); per-file attribution in [`CREDITS.md`](CREDITS.md).
* Fonts — Cormorant Garamond and Manrope via Fontsource (SIL Open Font License).
* Audio — original, synthesised by this project.
* Reference screenshots supplied with the brief were used for art direction only; none of their imagery or branding appears in the film.
