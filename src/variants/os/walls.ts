/**
 * Wallpapers. "scene" ones are drawn live from colour tokens (hills, sun, optional 3D).
 * "art" (rendered for this site) and "photo" (taken by the site owner) are images in public/wallpapers.
 * Image files carry a version in the name because they are cached for a year.
 * Every id also needs its colour tokens in os.module.css (`.root[data-wall='id']`).
 */
const LIST = [
  { id: 'teal', label: 'Teal harbour', kind: 'scene' },
  { id: 'ember', label: 'Ember dusk', kind: 'scene' },
  { id: 'slate', label: 'Slate night', kind: 'scene' },
  { id: 'ridges', label: 'Quiet ridges', kind: 'art' },
  { id: 'dunes', label: 'Long dunes', kind: 'art' },
  { id: 'paper', label: 'Paper tide', kind: 'art' },
  { id: 'planet', label: 'Ringed giant', kind: 'art' },
  { id: 'kangchenjunga', label: 'Kangchenjunga', kind: 'photo' },
  { id: 'sunrise', label: 'Hill sunrise', kind: 'photo' },
  { id: 'dusk', label: 'Wires at dusk', kind: 'photo' },
  { id: 'boats', label: 'Two boats', kind: 'photo' },
] as const

export type Wall = (typeof LIST)[number]['id']
export type WallInfo = { id: Wall; label: string; kind: 'scene' | 'art' | 'photo' }

export const WALL_LIST: readonly WallInfo[] = LIST
export const WALLS: Wall[] = LIST.map((w) => w.id)

const file = (id: Wall, size = '') => `/wallpapers/${id}${size}-v1.webp`

/** Image files of a wallpaper, or null when it is drawn from colour tokens. */
export function wallImage(id: Wall) {
  const w = WALL_LIST.find((x) => x.id === id)
  if (!w || w.kind === 'scene') return null
  return {
    src: file(id),
    srcSet: `${file(id, '-1280')} 1280w, ${file(id)} 2560w`,
    thumb: file(id, '-thumb'),
  }
}
