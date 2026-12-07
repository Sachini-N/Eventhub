# 04 — Color Palette & Design Tokens

> **Part of:** TRACE Brand Design Documentation (`branding/`)  
> **Code Tokens:** `tokens/trace-brand-tokens.css` & `tokens/trace-brand-tokens.json`

---

## 1. Core Brand Palette

| Color Name | CSS Variable | Role / Pillar | HEX | RGB | CMYK |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Iris Purple** | `--trace-iris` | Primary Hero · Accelerators & Incubators | `#5E48F5` | `94, 72, 245` | `72, 68, 0, 0` |
| **Royal Blue** | `--trace-royal` | Primary Anchor · Education & Talent | `#1126BC` | `17, 38, 188` | `100, 89, 0, 2` |
| **Bright Violet** | `--trace-violet` | Secondary Accent · Industry & Biz | `#8745FF` | `135, 69, 255` | `59, 68, 0, 0` |
| **Raw Mango** | `--trace-mango` | Pillar Accent · Connector Hub | `#49A92C` | `73, 169, 44` | `74, 11, 100, 1` |
| **Aanamalu** | `--trace-aanamalu` | High-Energy Highlight · Design & Creativity | `#F1F76E` | `241, 247, 110` | `8, 0, 72, 0` |

---

## 2. Full Tint & Shade Scales (`50` – `900`)

| Family | `50` (Tint) | `100` (Surface) | `300` (Soft) | `500` (Core) | `700` (Deep) | `900` (Dark) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Iris Purple** | `#F2F0FF` | `#DEE2FC` | `#9FA8F9` | `#5E48F5` | `#402BD0` | `#302684` |
| **Royal Blue** | `#EEF3FE` | `#DBE8FD` | `#97B8F9` | `#1727E7` | `#1126BC` | `#182B97` |
| **Bright Violet** | `#F5F2FE` | `#ECE8FD` | `#C3B2FA` | `#8745FF` | `#6C25DA` | `#37217D` |
| **Raw Mango** | `#F0FAE9` | `#E2F4D5` | `#A3DD83` | `#49A92C` | `#3F6C2A` | `#2D4923` |
| **Aanamalu** | `#FDFEE8` | `#F5FBCB` | `#F2F782` | `#F1F76E` | `#957E2B` | `#695222` |

---

## 3. Neutral Ramp (UI & Documents)

| Token | CSS Variable | HEX | Usage |
| :--- | :--- | :--- | :--- |
| **TRACE Ink** | `--trace-ink` | `#0B0D1F` | Primary text, dark hero backgrounds |
| **Slate 900** | `--trace-slate-900` | `#161932` | Dark UI cards & elevated panels |
| **Slate 700** | `--trace-slate-700` | `#383D5C` | Secondary body copy & descriptions |
| **Slate 500** | `--trace-slate-500` | `#666C89` | Captions, metadata, footers |
| **Slate 300** | `--trace-slate-300` | `#CBD0E2` | Form borders, signature rules |
| **Slate 200** | `--trace-slate-200` | `#E4E7F2` | Card borders, table dividers |
| **Slate 100** | `--trace-slate-100` | `#F4F5FA` | Subtle page & card surfaces |
| **White** | `--trace-white` | `#FFFFFF` | Primary document & web canvas |

---

## 4. Official Gradients
- `--trace-grad-primary`: `linear-gradient(135deg, #1126BC 0%, #5E48F5 55%, #8745FF 100%)`
- `--trace-grad-dark`: `linear-gradient(135deg, #0B0D1F 0%, #182B97 60%, #37217D 100%)`
- `--trace-grad-logo`: `linear-gradient(180deg, #1128F1 0%, #182B97 100%)`
- `--trace-grad-spectrum`: `linear-gradient(90deg, #49A92C 0%, #5E48F5 25%, #1126BC 50%, #8745FF 75%, #F1F76E 100%)`

---

## 5. WCAG Accessibility & Contrast Rules
- **Aanamalu (`#F1F76E`) Text:** ONLY permitted on **Iris Purple (`#5E48F5`)**, **Royal Blue (`#1126BC`)**, or **TRACE Ink (`#0B0D1F`)**. NEVER place yellow text on white.
- **Light Aanamalu Surfaces (`#FDFEE8` / `#F5FBCB`):** Always pair with deep olive-brown text (`#695222`).
- **Body Text on White:** Always use `#0B0D1F` or `#383D5C` (never light slate below `#666C89` for body copy).
