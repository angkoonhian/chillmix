# ChillMix — Sound Sourcing Specification

All 16 sounds in `public/sounds/` are currently **placeholder files**. Replace each with a
real royalty-free recording before shipping to production.

## Requirements per sound

| Property | Requirement |
|---|---|
| Format | MP3 (128 kbps minimum, 192 kbps recommended) |
| Loop | Seamless — no audible gap at the loop point |
| Duration | 30–120 seconds (longer = fewer audible loop seams) |
| Channels | Stereo |
| Sample rate | 44.1 kHz |

---

## Sound-by-sound sourcing guide

### Nature

| ID | Name | Search terms | Notes |
|---|---|---|---|
| `rain` | Rain (steady) | "steady rain ambience loop", "gentle rain loop" | Avoid thunder pops; steady white-noise-like rain |
| `heavy-rain` | Heavy Rain | "heavy downpour loop", "monsoon rain ambience" | Higher intensity, no distinct thunder |
| `thunder` | Thunder | "distant thunder loop", "thunder rumble ambience" | Distant rumbles only — not sharp cracks |
| `ocean` | Ocean Waves | "ocean waves loop", "beach surf ambience" | Consistent wave rhythm |
| `river` | River / Stream | "stream babbling loop", "river water ambience" | Gentle babbling, no waterfall roar |
| `wind` | Wind | "soft wind loop", "breeze ambience" | Gentle; avoid sharp gusts |

### Environment

| ID | Name | Search terms | Notes |
|---|---|---|---|
| `fireplace` | Fireplace | "fireplace crackling loop", "wood fire ambience" | Crackling without pop artifacts |
| `cafe` | Cafe Chatter | "coffee shop ambience loop", "cafe background noise" | Indistinct chatter, espresso sounds |
| `city-night` | City Night | "city night ambience", "urban night sounds loop" | Distant traffic, crickets, low hum |
| `train` | Train Journey | "train interior ambience", "train rolling sound loop" | Rhythmic clacking + cabin hum |

### Wildlife

| ID | Name | Search terms | Notes |
|---|---|---|---|
| `birds` | Birds Singing | "birdsong loop", "bird chorus morning ambience" | Multiple bird species, not single chirps |
| `crickets` | Crickets | "cricket ambience loop", "night cricket sounds" | Dense chorus; uniform tone |
| `frogs` | Frogs | "frog chorus loop", "pond frogs ambience" | Croaking chorus |
| `owl` | Owl Hooting | "owl hoot loop", "barn owl ambience" | Occasional calls against quiet background |

### Ambient

| ID | Name | Search terms | Notes |
|---|---|---|---|
| `white-noise` | White Noise | "white noise loop", "pink noise sleep" | Pure, even frequency distribution |
| `deep-hum` | Deep Hum | "brown noise loop", "binaural drone", "deep hum ambience" | Low-frequency, meditative |

---

## Recommended royalty-free sources

### Free

- **Freesound.org** — `https://freesound.org`
  - Massive community library; filter by CC0 for commercial-safe use
  - Look for sounds tagged "loop", "seamless", "ambience"
  - Always check license: CC0 = public domain, CC-BY = credit required

- **Pixabay Sound Effects** — `https://pixabay.com/sound-effects/`
  - 100% royalty-free, no attribution required
  - Good search: "rain", "fire", "ocean", etc.

- **Zapsplat** — `https://www.zapsplat.com`
  - Free plan requires account; large ambient library

- **BBC Sound Effects** — `https://sound-effects.bbcrewind.co.uk`
  - RemArc licence — free for personal/non-commercial; check terms for commercial

### Paid (higher quality, easier licensing)

- **Splice** — `https://splice.com/sounds` — subscription model
- **Soundsnap** — `https://www.soundsnap.com`
- **AudioJungle** — `https://audiojungle.net` — per-sound purchase

---

## Making seamless loops

If a sound has an audible click or gap at the loop point:

1. **Use Audacity** (free): Edit > Find Zero Crossings, trim to matching zero-crossing points
2. **Use ffmpeg**: `ffmpeg -i input.wav -af "aloop=0:size=10000" output.mp3`
3. Cross-fade the end into the beginning: export as WAV first, then overlap ~0.5–2 seconds

---

## File naming

Files must match exactly (all lowercase, hyphens):

```
public/sounds/
  rain.mp3
  heavy-rain.mp3
  thunder.mp3
  ocean.mp3
  river.mp3
  wind.mp3
  fireplace.mp3
  cafe.mp3
  city-night.mp3
  train.mp3
  birds.mp3
  crickets.mp3
  frogs.mp3
  owl.mp3
  white-noise.mp3
  deep-hum.mp3
```
