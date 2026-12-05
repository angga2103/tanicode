# V2.3 Design System Specification — Tani Code

---

## 1. Color Tokens (`src/styles/tokens.css`)
- **Core Palette**: Olive Green `#536B45`, Slate Blue `#26394B`, Harvest Amber `#D99A38`, Warm Ivory `#F3F1E9`, Deep Charcoal `#252A27`.
- **Tonal Surfaces**: `--surface-paper: #FAF9F5`, `--surface-sage: #E8ECE2`, `--surface-amber-soft: #F5EBD7`, `--surface-slate-soft: #E6ECF1`.
- **Elevation**: `--shadow-soft: 0 2px 10px rgba(38, 57, 75, 0.05)`, `--shadow-elevated: 0 12px 28px rgba(38, 57, 75, 0.09)`.

## 2. Typography Tokens (`src/styles/tokens.css` & `base.css`)
- **Families (100% lokal `@fontsource`)**: `Manrope` (display/heading), `Inter` (body/UI), `JetBrains Mono` (teknis/metadata).
- **Scale**:
  - `--text-display`: `clamp(2.25rem, 4.3vw, 3.6rem)`
  - `--text-h1`: `clamp(2.05rem, 3.8vw, 3.25rem)`
  - `--text-h2`: `clamp(1.55rem, 2.5vw, 2.2rem)`
  - `--text-h3`: `1.22rem`
  - `--text-lead`: `1.08rem` (`line-height: 1.74`)
  - `--text-body`: `1rem` (`line-height: 1.68`, artikel `1.0625rem` / `1.85`)
  - `--text-mono`: `0.78rem`

## 3. Layout & Breakpoints
- Container max-width: `1160px`, padding `24px` (`18px` pada `<= 560px`).
- Breakpoints utama: `980px` (tablet landscape), `820px` (tablet portrait & mobile drawer), `560px` (mobile 360px–390px).
