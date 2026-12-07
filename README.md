# Astral Age Sprint: One Minute of Star Magic

[![Astral Age Sprint](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c.svg)](https://make.fun/c/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![Rank](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/vansouthrace/astral-age-sprint/rank.svg)](https://make.fun/c/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![Reward](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/vansouthrace/astral-age-sprint/reward.svg)](https://make.fun/c/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)

A 40-second vertical pilot for an 80s New Age space magic fantasy series: a hooded traveller in an indigo cloak, marked by a glowing amber sigil, crosses a crystal world under a living nebula sky — and is remembered by the last shot.

## The video

Five scenes, eight seconds each, cut in story order — a complete miniature arc in 40 seconds, with the traveller met in the first shot and remembered in the last:

1. **The Ridge** — the traveller appears on a ridge of luminous violet crystals beneath a swirling nebula sky.
2. **The Crystal Forest** — walking between giant glowing crystals and floating chrome geometry.
3. **The Sigil** — a raised hand wakes rings of golden runes and opens a portal of light.
4. **The Star Bridge** — crossing a bridge of starlight between floating islands, a ringed planet overhead.
5. **The Moon** — the traveller stands in silhouette before a huge glowing moon, sigil shining, and turns toward the viewer.

The same traveller opens and closes the film: hooded, face in shadow, indigo cloak with silver trim, amber sigil on the chest.

## How it was made

- The five clips were generated as original AI video from fresh text prompts written for this entry (no borrowed footage, art, music, or characters; no real people).
- The clips were assembled with ffmpeg: trimmed to 8 seconds each, upscaled to 1080×1920, concatenated in order.
- The soundtrack is an original ambient drone synthesized with ffmpeg — layered sine pads (55, 82.41, 110, 164.81, 220 Hz) over filtered pink noise, faded in and out. No stock or sampled music.
- `keyframes.jpg` is the sheet of 8 stills made from `video.mp4` with the exact commands in the competition kit's RULES.txt.

## Files

- `video.mp4` — the pilot: 40 s, 1080×1920, H.264 + AAC.
- `keyframes.jpg` — the 8-still sheet the judge sees (1004×886).
- `main.ts` — entry program: copies `keyframes.jpg` to `$MAKEFUN_OUTPUT_DIR/entry.png` and prints the path.
- `LICENSE` — MIT.

## Stack

- Video generation: AI video model (original prompts, this session only)
- Assembly & audio: ffmpeg 8.1 (libx264, AAC)
- Entry program: Node 22, TypeScript, standard library only
