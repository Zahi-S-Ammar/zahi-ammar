# Design Tokens

Token reference for **The Reading Room**. Use utility classes and CSS variables — never raw values.

## Colors

Apply with any color utility: `bg-<name>`, `text-<name>`, `border-<name>`, `ring-<name>`, `divide-<name>`, etc.

| Name | CSS variable |
|---|---|
| `background` | `--background` |
| `surface` | `--surface` |
| `elevated` | `--elevated` |
| `foreground` | `--foreground` |
| `card` | `--card` |
| `card-foreground` | `--card-foreground` |
| `popover` | `--popover` |
| `popover-foreground` | `--popover-foreground` |
| `primary` | `--primary` |
| `primary-foreground` | `--primary-foreground` |
| `secondary` | `--secondary` |
| `secondary-foreground` | `--secondary-foreground` |
| `muted` | `--muted` |
| `muted-foreground` | `--muted-foreground` |
| `accent` | `--accent` |
| `accent-foreground` | `--accent-foreground` |
| `gold` | `--gold` |
| `gold-soft` | `--gold-soft` |
| `gold-foreground` | `--gold-foreground` |
| `sage` | `--sage` |
| `success` | `--success` |
| `destructive` | `--destructive` |
| `destructive-foreground` | `--destructive-foreground` |
| `border` | `--border` |
| `input` | `--input` |
| `ring` | `--ring` |

## Typography

Typography classes (`font-*` for families, `text-*` for sizes):

| Class | CSS variable |
|---|---|
| `font-sans` | `--font-sans` |
| `font-display` | `--font-display` |
| `font-mono` | `--font-mono` |
| `text-display` | `--text-display` |
| `text-display--line-height` | `--text-display--line-height` |
| `text-headline` | `--text-headline` |
| `text-headline--line-height` | `--text-headline--line-height` |
| `text-eyebrow` | `--text-eyebrow` |

## Spacing

Apply with any spacing utility: `p-<name>`, `m-<name>`, `gap-<name>`, `space-<name>`, `w-<name>`, `h-<name>`, etc.

| Name | CSS variable |
|---|---|
| — | `--text-display--letter-spacing` |
| — | `--text-headline--letter-spacing` |
| — | `--text-eyebrow--letter-spacing` |

## Border Radius

Border-radius classes:

| Class | CSS variable |
|---|---|
| `rounded-sm` | `--radius-sm` |
| `rounded-md` | `--radius-md` |
| `rounded-xl` | `--radius-xl` |
| `rounded-2xl` | `--radius-2xl` |
| `rounded` | `--radius` |

## Shadows

Box-shadow classes:

| Class | CSS variable |
|---|---|
| `shadow-soft` | `--shadow-soft` |
| `shadow-lift` | `--shadow-lift` |
| `shadow-glow` | `--shadow-glow` |

## Other

Reference via `var(--name)` in inline styles or CSS.

| CSS variable |
|---|
| `--ease-luxe` |
| `--ease-spring` |
| `--animate-float` |
| `--animate-marquee` |
| `--animate-blink` |

