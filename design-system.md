# SIGNAL CITY: design system

Source of truth for `adhritverma.dev`. Do not re-litigate these values in components.

**The idea.** Everything Adhrit builds runs when nobody is watching, so the site is one night in one
city. It opens at dusk when the last person logs off, passes through a district per project, and ends
at sunrise with everything still running. Below street level the city drains into falling data.

**Reference.** Watch Dogs 2's key art and cinematics: a skyline dissolving into columns of dots,
thin wires between buildings, dither, hard type. All artwork here is original. No game logos, names
or footage.

**Restraint.** The picture is loud, so everything else is quiet: one display face, one accent, no
stickers, no neon, no cursor tricks. An earlier version put every effect on screen at once and was
rejected as too much. The correction after it (engineering drawings) was rejected as not creative.

---

## 1. Colour

| Token | Hex | Role |
|---|---|---|
| `ground` | `#0B090F` | Below street level. Where reading happens. Same value as `GROUND` in the shader. |
| `ink` | `#ECE7DC` | Text and titles. |
| `dim` | `#ACA6B3` | Secondary text. |
| `lit` | `#FFC454` | A lit window. Primary action, key figures. The only UI accent. |
| `line` | `#2A2632` | Row rules. |

Black (`#000`) is only for the letterbox bars and footer. Every other colour belongs to a **scene** in
`src/lib/city.ts`, never to a component.

## 2. Type

- **Archivo Black** (`font-display`): titles, figures, project names. Heavy enough to read while sliced.
- **Inter Tight** (`font-sans`): everything else, sentence case, 17px and up for body.

Titles size themselves: `Title` works out the longest word and picks the largest size that fits, capped
by viewport height. `line` keeps the whole title on one line from 700px up.

## 3. The pieces (`src/components/film.tsx`)

| Piece | What it is |
|---|---|
| `Shot` | A window onto the city. Names a scene with `data-scene`. Little text, bottom-aligned. |
| `Ground` | Solid reading section with dithered edges. All long text lives here. |
| `Title` | Arrives in nine displaced slices, on the frame its scene cuts in. |
| `Sub` | Film subtitle. Every wrapped line carries its own strip, so it reads over any picture. |
| `Steps` | A pipeline drawn as the wire between towers. Built from `flow.nodes`. |

The nav is the top letterbox bar. The bottom bar holds the hour, a caption and the pause button.

## 4. The city (`src/lib/city.ts`, `src/components/City.tsx`)

One fixed canvas in the root layout, so navigation melts to the next district instead of reloading.
The near row has 71 towers, for TableFox's 71 tables. Each project's scene says how it works:

| Scene | Hour | What it shows |
|---|---|---|
| `jimmy` | 20:15 | Four windows. At most four cards an hour. |
| `contrast` | 21:50 | A beam; behind it the city is readable, ahead of it it isn't. |
| `clauseguard` | 23:30 | Three lit towers for three agents, and one red flag. |
| `tablefox` | 01:20 | Six towers lit out of 71. |
| `lookout` | 03:00 | Two towers, one wire. |
| `gdc` | 04:10 | Windows at four brightness levels. |
| `tasx` | 05:05 | A new tower goes up floor by floor. |

A new project needs a scene with the same id as its slug, then `node scripts/stills.mjs`.

**Cost rules**
- One fragment per dither cell (about 480 × 270), scaled up with `image-rendering: pixelated`.
- 30 fps. Nothing is drawn while no `Shot` is on screen.
- CSS motion is `transform` only, apart from the 8px packet on `Steps`.

## 5. Accessibility floor

- Reduced motion: the city is a still frame per scene, no melt, no slices.
- The pause button is on screen whenever the city is.
- Canvas, bar caption and slices are `aria-hidden`; the real title text sits beside the slices.
- Without WebGL2 or JavaScript there is a CSS sunset and all the content.
- One `h1` per page. Keep `npm run inspect` at 0 findings.
