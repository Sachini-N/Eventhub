# 06 — Website UI Design & Component Standards

> **Part of:** TRACE Brand Design Documentation (`branding/`)  
> **Mandatory Reference:** Every website update, new page, or frontend component MUST follow these rules alongside `tokens/trace-brand-tokens.css`.

---

## 1. Surface & Layout Architecture
- **Light Mode Default:** Clean white (`#FFFFFF`) or subtle Slate 100 (`#F4F5FA`) canvas with `--trace-ink` (`#0B0D1F`) text.
- **Hero & Feature Banners:** Use `--trace-grad-dark` (`#0B0D1F` → `#182B97` → `#37217D`) or `--trace-grad-primary` (`#1126BC` → `#5E48F5` → `#8745FF`) with **Reversed White** typography, **Aanamalu (`#F1F76E`)** eyebrow/highlight callouts, and cropped `trace-hologram.svg` at `10%–18%` opacity.
- **Max Content Width:** `1200 px` (standard) or `1120 px` (editorial), `24–28 px` horizontal padding on mobile/tablet.
- **Border Radii:** Cards `12–16 px` (`--radius-md`), Hero panels `20 px` (`--radius-lg`), Buttons `8–10 px`, Badges/Pills `9999px` (`--radius-pill`).

---

## 2. Core UI Component Rules

### Buttons
| Variant | Background | Text | Border | Hover State |
| :--- | :--- | :--- | :--- | :--- |
| **Primary CTA** | `--trace-iris` (`#5E48F5`) | `#FFFFFF` | None | `--trace-iris-700` (`#402BD0`) + `translateY(-1px)` |
| **Secondary CTA** | `--trace-royal` (`#1126BC`) | `#FFFFFF` | None | `--trace-royal-900` (`#182B97`) |
| **High-Contrast Dark Hero CTA** | `--trace-aanamalu` (`#F1F76E`) | `--trace-ink` (`#0B0D1F`) | None | `--trace-aanamalu-300` (`#F2F782`) |
| **Outline / Ghost** | Transparent / `--trace-slate-100` | `--trace-royal` (`#1126BC`) | `1px solid --trace-slate-200` | `--trace-iris-50` (`#F2F0FF`) |

*All button labels use **Space Grotesk SemiBold (`600`)**.*

### Cards & Pillar Modules
- **Standard Card:** `#FFFFFF` surface, `1px solid #E4E7F2`, `14px` radius, `--shadow-sm` resting / `--shadow-md` hover.
- **Pillar-Coded Card:** Add a `4px` top accent border in the pillar's exact color (`#49A92C`, `#5E48F5`, `#1126BC`, `#8745FF`, or `#957E2B`) and include the official pillar icon from `assets/pillars/`.

### Navigation Header & Footer
- **Navbar:** Left-aligned `trace-logo-gradient.svg` (light header) or `trace-logo-white.svg` (dark/purple header), minimum `96 px` logo width, `Space Grotesk` nav links.
- **Top/Bottom Brand Divider:** Include the 5-segment `.trace-spectrum-bar` (`4px–5px` height) on hero transitions or above the site footer.
- **Footer:** Must include `TRACE (G A 2803)`, `Bay 06, TRACE Expert City, Maradana Road, Colombo 10, Sri Lanka`, `www.trace.lk`, and `"The future is you."`

### Forms & Tables
- **Inputs:** `1px solid #CBD0E2`, `8px` radius, `Manrope Regular`, focus ring `2px solid #5E48F5`.
- **Tables:** Header row in `--trace-ink` (`#0B0D1F`) or `--trace-royal` (`#1126BC`) with white `Space Grotesk` uppercase labels; zebra rows alternating `#FFFFFF` and `#F4F5FA`.
