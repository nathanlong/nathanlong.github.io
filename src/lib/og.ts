// Social preview cards (1200×630), rendered with Satori over a raster
// background that sharp prepares. Plain Node only (no astro: imports), so a
// script can render cards outside a build too.
//
// The type fills the card. An image (if any) becomes a duotone texture in
// the daypart's colors behind it; with no image, the background is the
// site's glow wash in that daypart. (No grain: it bloats the JPEGs.)
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import Color from 'colorjs.io';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import sharp from 'sharp';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

// How much of the daypart's accent goes into an image's second color (the
// rest is the surface). Light cards use it for lines; dark cards use it for
// highlights, so a lower value keeps dark cards darker for the type on top.
const IMAGE_TINT = { light: 0.4, dark: 0.3 };

const root = process.cwd();
const asset = (p: string) => path.join(root, p);

export type DaypartId =
  'dawn' | 'morning' | 'noon' | 'afternoon' | 'evening' | 'midnight';

export const DAYPART_IDS: DaypartId[] = [
  'dawn',
  'morning',
  'noon',
  'afternoon',
  'evening',
  'midnight',
];

type Token =
  | 'surface'
  | 'surface-sunken'
  | 'surface-glow'
  | 'text-strong'
  | 'text'
  | 'text-muted'
  | 'accent';
type Palette = Record<Token, string>;

// --- Colors, read from dayparts.css so the cards follow the site ---------

let palettes: Record<string, { light: Palette; dark: Palette }> | undefined;

function getPalette(daypart: DaypartId, dark: boolean): Palette {
  palettes ??= parsePalettes(
    fs.readFileSync(asset('src/styles/dayparts.css'), 'utf8'),
  );
  return palettes[daypart][dark ? 'dark' : 'light'];
}

// Satori doesn't understand oklch(), so convert each token to sRGB hex
function parsePalettes(css: string) {
  const out: Record<string, { light: Palette; dark: Palette }> = {};
  for (const block of css.matchAll(
    /\[data-daypart='(\w+)'\]\s*\{([\s\S]*?)\n\}/g,
  )) {
    const light = {} as Palette;
    const dark = {} as Palette;
    for (const m of block[2].matchAll(
      /--([\w-]+):\s*light-dark\(\s*(oklch\([^)]*\)),\s*(oklch\([^)]*\))\s*\)/g,
    )) {
      const toHex = (c: string) =>
        new Color(c).to('srgb').toGamut().toString({ format: 'hex' });
      light[m[1] as Token] = toHex(m[2]);
      dark[m[1] as Token] = toHex(m[3]);
    }
    out[block[1]] = { light, dark };
  }
  return out;
}

const rgb = (hex: string) => {
  const c = new Color(hex).to('srgb');
  return c.coords.map((v) => Math.round((v ?? 0) * 255)) as [
    number,
    number,
    number,
  ];
};

// --- Raster layers (sharp) -----------------------------------------------

const dataUri = (buf: Buffer, type = 'png') =>
  `data:image/${type};base64,${buf.toString('base64')}`;

const FOCUS_KEYWORDS: Record<string, number> = {
  left: 0,
  top: 0,
  center: 0.5,
  right: 1,
  bottom: 1,
};
const focusPart = (part: string) =>
  part.endsWith('%') ? Number(part.slice(0, -1)) / 100 : FOCUS_KEYWORDS[part];

/**
 * A focus like CSS object-position, as [x, y] fractions: "50% 15%", "top",
 * "right bottom". One value sets the axis it names (x for a percentage) and
 * centers the other.
 */
export function parseFocus(focus: string): [number, number] {
  const parts = focus.trim().split(/\s+/);
  const valid = (p: string) => /^\d{1,3}%$/.test(p) || p in FOCUS_KEYWORDS;
  if (parts.length > 2 || !parts.every(valid))
    throw new Error(`Invalid social image focus: "${focus}"`);
  if (parts.length === 1) {
    const [p] = parts;
    return p === 'top' || p === 'bottom'
      ? [0.5, focusPart(p)]
      : [focusPart(p), 0.5];
  }
  // Keywords may come in either order ("top left"); percentages are x then y
  let [a, b] = parts;
  if (a === 'top' || a === 'bottom' || b === 'left' || b === 'right')
    [a, b] = [b, a];
  return [focusPart(a), focusPart(b)];
}

/**
 * The image scaled to cover the card. With a focus, that point stays in
 * view; without one, sharp picks the most interesting region. GIFs use
 * their first frame.
 */
async function cropToCard(imagePath: string, focus?: string) {
  const image = sharp(imagePath, { animated: false });
  if (!focus)
    return image.resize(OG_WIDTH, OG_HEIGHT, {
      fit: 'cover',
      position: 'attention',
    });
  const [fx, fy] = parseFocus(focus);
  const { width = OG_WIDTH, height = OG_HEIGHT } = await sharp(imagePath, {
    animated: false,
  }).metadata();
  const scale = Math.max(OG_WIDTH / width, OG_HEIGHT / height);
  const w = Math.max(OG_WIDTH, Math.round(width * scale));
  const h = Math.max(OG_HEIGHT, Math.round(height * scale));
  return image.resize(w, h).extract({
    left: Math.round((w - OG_WIDTH) * fx),
    top: Math.round((h - OG_HEIGHT) * fy),
    width: OG_WIDTH,
    height: OG_HEIGHT,
  });
}

/** The image in two colors: shadows → `dark`, highlights → `light` */
async function duotone(
  imagePath: string,
  dark: string,
  light: string,
  focus?: string,
) {
  const { data, info } = await (
    await cropToCard(imagePath, focus)
  )
    .flatten({ background: '#ffffff' })
    .grayscale()
    .normalise()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const [d, l] = [rgb(dark), rgb(light)];
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < info.width * info.height; i++) {
    const t = data[i * info.channels] / 255;
    for (let c = 0; c < 3; c++) out[i * 3 + c] = d[c] + (l[c] - d[c]) * t;
  }
  return sharp(out, {
    raw: { width: info.width, height: info.height, channels: 3 },
  })
    .jpeg({ quality: 85 })
    .toBuffer();
}

/** The site's page wash: the daypart's glow fading into its surface */
async function wash(palette: Palette) {
  const gradient = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}">
      <defs>
        <radialGradient id="g" cx="15%" cy="0%" r="110%">
          <stop offset="0" stop-color="${palette['surface-glow']}"/>
          <stop offset="1" stop-color="${palette.surface}"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
    </svg>`);
  return sharp(gradient).png().toBuffer();
}

/** The avatar, optionally in a hat (hats are drawn on the avatar's canvas) */
async function avatar(hatPath?: string, height = 300) {
  const base = sharp(asset('src/assets/images/avatar-base.png'));
  const layered = hatPath
    ? await base
        .composite([{ input: hatPath }])
        .png()
        .toBuffer()
    : await base.png().toBuffer();
  return sharp(layered).resize({ height }).png().toBuffer();
}

/** Images narrower than this (emoji, sprites) are too small for a card */
const MIN_IMAGE_WIDTH = 500;

/** The first image file that's big enough to fill a card, if any */
export async function firstUsableImage(paths: string[]) {
  for (const p of paths) {
    const { width = 0 } = await sharp(p).metadata();
    if (width >= MIN_IMAGE_WIDTH) return p;
  }
  return undefined;
}

// --- Cache ---------------------------------------------------------------

// Rendering takes a moment per card, so finished cards are kept between
// builds, keyed by everything that goes into them: the options, the files
// they read, and this renderer's own source.
const CACHE_DIR = asset('node_modules/.cache/og-cards');

function cacheKey(options: CardOptions) {
  const files = [
    'src/lib/og.ts',
    'src/styles/dayparts.css',
    'src/assets/images/avatar-base.png',
    'src/assets/fonts/Inter-SemiBold.ttf',
    'src/assets/fonts/InterDisplay-Black.ttf',
  ].map(asset);
  if (options.image) files.push(options.image);
  if (options.hat) files.push(options.hat);
  const hash = crypto.createHash('sha256').update(JSON.stringify(options));
  for (const f of files) {
    const { size, mtimeMs } = fs.statSync(f);
    hash.update(`${f}:${size}:${mtimeMs}`);
  }
  return hash.digest('hex').slice(0, 32);
}

/** renderCard, reusing the image from an earlier build when nothing changed */
export async function renderCardCached(options: CardOptions): Promise<Buffer> {
  const file = path.join(CACHE_DIR, `${cacheKey(options)}.jpg`);
  if (fs.existsSync(file)) return fs.readFileSync(file);
  const png = await renderCard(options);
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(file, png);
  return png;
}

// --- Layout (Satori) -----------------------------------------------------

type Node = { type: string; props: Record<string, unknown> };
const h = (
  type: string,
  style: Record<string, unknown>,
  ...children: (Node | string | false | undefined)[]
): Node => ({
  type,
  props: { style, children: children.filter((c) => c !== false && c != null) },
});
const img = (src: string, style: Record<string, unknown>): Node => ({
  type: 'img',
  props: { src, style },
});

// Inter stands in for the site's system-ui stack (San Francisco on Apple
// devices can't be bundled). Satori needs static, non-variable font files.
let fonts: { name: string; data: Buffer; weight: 600 | 900 }[] | undefined;
const getFonts = () =>
  (fonts ??= [
    {
      name: 'Inter',
      data: fs.readFileSync(asset('src/assets/fonts/Inter-SemiBold.ttf')),
      weight: 600,
    },
    {
      name: 'Inter',
      data: fs.readFileSync(asset('src/assets/fonts/InterDisplay-Black.ttf')),
      weight: 900,
    },
  ]);

/** Smaller type for longer titles, so every title fits in three lines */
function titleSize(title: string, large: number) {
  if (title.length <= 24) return large;
  if (title.length <= 40) return Math.round(large * 0.8);
  if (title.length <= 60) return Math.round(large * 0.66);
  return Math.round(large * 0.54);
}

export interface CardOptions {
  /**
   * standard: kicker, title, mark and URL (the default)
   * profile: just the title (a name) in huge type, the kicker (a role)
   * under it, and a large avatar
   */
  layout?: 'standard' | 'profile';
  title: string;
  /** Small label above the title, e.g. "Net Noodlings" */
  kicker: string;
  /** Oversized, faded text cropped off the top-right, e.g. "#140" */
  mark?: string;
  /** Background image file; without one, the card uses the daypart wash */
  image?: string;
  /** Where to crop the image, like CSS object-position: "50% 15%", "top" */
  focus?: string;
  /** Hat image file for the avatar; without one, the bare avatar */
  hat?: string;
  daypart: DaypartId;
  /** Light or dark variant of the daypart's colors */
  dark: boolean;
}

export async function renderCard(options: CardOptions): Promise<Buffer> {
  const { title, kicker, mark, image, focus, hat, daypart, dark } = options;
  const palette = getPalette(daypart, dark);
  if (options.layout === 'profile')
    return toJpeg(
      profileCard(
        await wash(palette),
        dataUri(await avatar(hat, PROFILE_AVATAR_HEIGHT)),
        { title, kicker },
        palette,
      ),
    );
  // The image's second color: the surface with a faint accent
  const tint = Color.mix(
    palette.surface,
    palette.accent,
    IMAGE_TINT[dark ? 'dark' : 'light'],
    {
      space: 'oklch',
    },
  )
    .to('srgb')
    .toString({ format: 'hex' });
  // Keep the image's light and dark the right way round: on a light card
  // paper is the surface and lines are the tint; on a dark card, shadows
  // sink into the surface and highlights take the tint.
  const [shadows, highlights] = dark
    ? [palette.surface, tint]
    : [tint, palette.surface];
  const background = image
    ? await duotone(image, shadows, highlights, focus)
    : await wash(palette);
  return toJpeg(
    typeCard(
      background,
      dataUri(await avatar(hat)),
      { title, kicker, mark },
      palette,
      Boolean(image),
    ),
  );
}

async function toJpeg(tree: Node) {
  const svg = await satori(tree as never, {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: getFonts(),
  });
  // JPEG: gradients and textures make PNGs several times larger
  return sharp(new Resvg(svg).render().asPng())
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();
}

function typeCard(
  background: Buffer,
  avatarSrc: string,
  { title, kicker, mark }: Pick<CardOptions, 'title' | 'kicker' | 'mark'>,
  palette: Palette,
  fromImage: boolean,
): Node {
  return h(
    'div',
    {
      display: 'flex',
      width: '100%',
      height: '100%',
      position: 'relative',
      fontFamily: 'Inter',
      backgroundColor: palette.surface,
      overflow: 'hidden',
    },
    img(dataUri(background, fromImage ? 'jpeg' : 'png'), {
      position: 'absolute',
      inset: 0,
      width: OG_WIDTH,
      height: OG_HEIGHT,
    }),
    // The mark, oversized and cropped off the right edge
    mark &&
      h(
        'div',
        {
          position: 'absolute',
          right: -40,
          top: -120,
          fontSize: 420,
          fontWeight: 900,
          letterSpacing: -20,
          color: palette.accent,
          opacity: 0.22,
        },
        mark,
      ),
    h(
      'div',
      {
        position: 'absolute',
        left: 64,
        right: 64,
        top: 56,
        bottom: 56,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      },
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: 2,
          textTransform: 'uppercase',
          color: palette.accent,
        },
        h('div', {
          width: 48,
          height: 6,
          borderRadius: 3,
          backgroundColor: palette.accent,
        }),
        kicker,
      ),
      h(
        'div',
        {
          display: 'flex',
          maxWidth: 860,
          fontSize: titleSize(title, 104),
          fontWeight: 900,
          lineHeight: 0.98,
          letterSpacing: -2,
          color: palette['text-strong'],
        },
        title,
      ),
      h(
        'div',
        {
          display: 'flex',
          fontSize: 28,
          fontWeight: 600,
          color: palette['text-muted'],
        },
        'nathan-long.com',
      ),
    ),
    img(avatarSrc, {
      position: 'absolute',
      right: 56,
      bottom: -60,
      height: 280,
    }),
  );
}

const PROFILE_AVATAR_HEIGHT = 800;

function profileCard(
  background: Buffer,
  avatarSrc: string,
  { title, kicker }: Pick<CardOptions, 'title' | 'kicker'>,
  palette: Palette,
): Node {
  return h(
    'div',
    {
      display: 'flex',
      width: '100%',
      height: '100%',
      position: 'relative',
      fontFamily: 'Inter',
      backgroundColor: palette.surface,
      overflow: 'hidden',
    },
    img(dataUri(background), {
      position: 'absolute',
      inset: 0,
      width: OG_WIDTH,
      height: OG_HEIGHT,
    }),
    // Kicker row like the newsletter cards, with the name under it
    h(
      'div',
      {
        position: 'absolute',
        left: 64,
        top: 56,
        display: 'flex',
        flexDirection: 'column',
        gap: 36,
      },
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: 2,
          textTransform: 'uppercase',
          color: palette.accent,
        },
        h('div', {
          width: 48,
          height: 6,
          borderRadius: 3,
          backgroundColor: palette.accent,
        }),
        kicker,
      ),
      h(
        'div',
        {
          display: 'flex',
          flexDirection: 'column',
          fontSize: 168,
          fontWeight: 900,
          lineHeight: 0.88,
          letterSpacing: -6,
          color: palette['text-strong'],
        },
        // One word per line, stacked
        ...title.split(' ').map((word) => h('div', { display: 'flex' }, word)),
      ),
    ),
    // Oversized avatar, its shoulders cropped by the bottom edge
    img(avatarSrc, {
      position: 'absolute',
      right: -20,
      top: 36,
      height: PROFILE_AVATAR_HEIGHT,
    }),
  );
}
