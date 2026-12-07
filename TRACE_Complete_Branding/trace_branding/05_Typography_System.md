# 05 — Typography System

> **Part of:** TRACE Brand Design Documentation (`branding/`)  
> **Bundled Fonts:** `assets/fonts/Space_Grotesk/` & `assets/fonts/Manrope/` (SIL Open Font License)

---

## 1. Official Font Pairing

| Role | Typeface | CSS Variable | Approved Weights | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Headlines & Display** | **Space Grotesk** | `--font-display` | `300, 400, 500, 600, 700` | Page titles, hero statements, section headers, KPIs, buttons, badges, eyebrows |
| **Body & Interface** | **Manrope** | `--font-body` | `300, 400, 500, 600, 700, 800` | Paragraphs, official letters, proposals, forms, tables, captions, UI copy |

---

## 2. Official Type Scale

| Role | Font | Weight | Web Size | Print Size | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | Space Grotesk | Bold (`700`) | `48–64 px` | `36–48 pt` | `1.05` | `-0.03em` |
| **Heading H1** | Space Grotesk | Bold (`700`) | `32–40 px` | `22–28 pt` | `1.15` | `-0.02em` |
| **Heading H2** | Space Grotesk | SemiBold (`600`) | `22–28 px` | `14–18 pt` | `1.25` | `-0.015em` |
| **Heading H3** | Space Grotesk | SemiBold (`600`) | `18–20 px` | `11.5–13 pt` | `1.30` | `-0.01em` |
| **Eyebrow / Tag** | Space Grotesk | Bold (`700`) | `11–12 px` | `8–9 pt` | `1.20` | `+0.12em` (UPPERCASE) |
| **Body Lead** | Manrope | Regular (`400`) | `16–18 px` | `11–12 pt` | `1.60` | `0` |
| **Body Default** | Manrope | Regular (`400`) | `14–15 px` | `10–10.5 pt` | `1.60` | `0` |
| **Caption / Meta** | Manrope | Medium (`500`) | `12 px` | `8–8.5 pt` | `1.40` | `0` |

---

## 3. Governance & Prohibited Fonts
- **Retired Fonts:** Legacy serif fonts (*Times New Roman*, *Georgia*) and generic defaults (*Arial*, *Calibri*) are strictly prohibited across all TRACE websites, apps, letterheads, ID cards, proposals, and certificates.
- **Loading Rule:** Always load local `.ttf` fonts via `tokens/trace-brand-tokens.css` or Google Fonts (`Space Grotesk` + `Manrope`) before rendering UI.
