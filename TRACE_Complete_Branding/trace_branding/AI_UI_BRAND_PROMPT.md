# MANDATORY PROMPT — TRACE Website, UI & Feature Implementation Brand Enforcement

> **CRITICAL / MUST-FOLLOW RULE:**  
> Copy this prompt into your repository's `AGENTS.md`, `.cursorrules`, `.agents/rules/`, or AI system instructions. **Every website change, new feature implementation, component creation, or UI update MUST follow this rule without exception.**

---

## Copy-Paste Mandatory System Prompt (For AI Agents & Developers)

```markdown
### MANDATORY RULE: TRACE BRAND IDENTITY & UI COMPLIANCE (NON-NEGOTIABLE)

Before making ANY change to the website, implementing ANY new feature, building ANY new page/component, or updating ANY UI element, you MUST FIRST read, reference, and strictly follow the official TRACE Branding Markdown documentation and design tokens:

1. System Overview: `TRACE_Complete_Branding/README.md`
2. Modular Design & Branding Specs:
   - `TRACE_Complete_Branding/branding/01_Brand_Strategy_and_Voice.md`
   - `TRACE_Complete_Branding/branding/02_Five_Pillars_Architecture.md`
   - `TRACE_Complete_Branding/branding/03_Logo_and_Hologram_System.md`
   - `TRACE_Complete_Branding/branding/04_Color_Palette_and_Tokens.md`
   - `TRACE_Complete_Branding/branding/05_Typography_System.md`
   - `TRACE_Complete_Branding/branding/06_UI_Design_and_Web_Components.md`
   - `TRACE_Complete_Branding/branding/07_Print_Merch_Signage_and_Social.md`
3. Master Brand Guidelines (Consolidated): `TRACE_Complete_Branding/TRACE_BRAND_GUIDELINES.md`
2. Modular Design & Branding Specs (`TRACE_Complete_Branding/trace_branding/`):
   - `TRACE_Complete_Branding/trace_branding/01_Brand_Strategy_and_Voice.md`
   - `TRACE_Complete_Branding/trace_branding/02_Five_Pillars_Architecture.md`
   - `TRACE_Complete_Branding/trace_branding/03_Logo_and_Hologram_System.md`
   - `TRACE_Complete_Branding/trace_branding/04_Color_Palette_and_Tokens.md`
   - `TRACE_Complete_Branding/trace_branding/05_Typography_System.md`
   - `TRACE_Complete_Branding/trace_branding/06_UI_Design_and_Web_Components.md`
   - `TRACE_Complete_Branding/trace_branding/07_Print_Merch_Signage_and_Social.md`
3. Master Brand Guidelines (Consolidated): `TRACE_Complete_Branding/trace_branding/TRACE_BRAND_GUIDELINES.md`
4. CSS & JSON Design Tokens: `TRACE_Complete_Branding/tokens/trace-brand-tokens.css` & `trace-brand-tokens.json`

#### STRICT ENFORCEMENT REQUIREMENTS (MUST-DO SCENARIO):
- **Design Tokens First:** Never hardcode random hex colors, fonts, or gradients. Always import and use the official CSS variables from `trace-brand-tokens.css` (e.g., `--trace-iris: #5E48F5`, `--trace-royal: #1126BC`, `--trace-violet: #8745FF`, `--trace-mango: #49A92C`, `--trace-aanamalu: #F1F76E`, `--trace-ink: #0B0D1F`).
- **Typography Enforcement:** All headings, titles, KPIs, and badges MUST use `Space Grotesk`. All body copy, paragraphs, forms, tables, and UI labels MUST use `Manrope`. Never introduce unapproved fonts (no Arial, Calibri, Times New Roman, or generic defaults).
- **5-Pillar Color Mapping:** Any UI section, card, event, tag, or module tied to a TRACE pillar MUST use that pillar's exact assigned color and official icon from `TRACE_Complete_Branding/assets/pillars/`:
  - Connector Hub → Raw Mango (`#49A92C`)
  - Accelerators & Incubators → Iris Purple (`#5E48F5`)
  - Education & Talent → Royal Blue (`#1126BC`)
  - Industry & Business Transformation → Bright Violet (`#8745FF`)
  - Design & Creativity Center → Aanamalu (`#F1F76E` with `#695222` text on light surfaces)
- **Logo Integrity:** Use ONLY the official SVG lockups in `TRACE_Complete_Branding/assets/logos/svg/`. Use `trace-logo-gradient.svg` on light surfaces and `trace-logo-white.svg` on dark, Iris Purple, or Royal Blue surfaces. Maintain 1× clear space, minimum 96px digital width, and NEVER stretch, rotate, recolor, or add heavy drop shadows.
- **Hologram & Spectrum Motif:** Use the official double-pentagon `trace-hologram.svg` for ambient corner framing (10%–25% opacity on heroes; 5%–9% on light backgrounds) and the 5-segment `.trace-spectrum-bar` for institutional headers/footers.
- **Accessibility & Contrast Gate:** NEVER place Aanamalu (`#F1F76E`) text on white or light backgrounds—use it ONLY on `#5E48F5`, `#1126BC`, or `#0B0D1F`. On `#FDFEE8` surfaces, use `#695222` text.
- **Official Legal & Brand Copy:** Always use `www.trace.lk` (never legacy `tracesrilanka.lk`), official registration `TRACE (G A 2803)`, address `Bay 06, TRACE Expert City, Maradana Road, Colombo 10, Sri Lanka`, and brand voice centered on `"The future is you."`

#### MANDATORY VERIFICATION GATE:
No website change, new implementation, or UI update is considered complete until you explicitly verify compliance against `TRACE_BRAND_GUIDELINES.md` across: (1) Colors & Tokens, (2) Space Grotesk & Manrope Typography, (3) Logo Variant & Clear Space, (4) Pillar Color/Icon Accuracy, (5) WCAG Contrast, and (6) Official TRACE Footer/Domain. If a requested UI change conflicts with these brand guidelines, flag the conflict and propose a brand-compliant alternative before proceeding.
```

---

## Pre-Merge / Pre-Delivery UI Compliance Checklist

Use this checklist on every Pull Request, new page, or UI update:

- [ ] Read and referenced `TRACE_BRAND_GUIDELINES.md` before writing UI code
- [ ] All colors come exclusively from `tokens/trace-brand-tokens.css` / `trace-brand-tokens.json`
- [ ] Headings use **Space Grotesk** and body/UI text uses **Manrope**
- [ ] Correct SVG logo variant used (`gradient` on light, `white` on dark/purple/blue) with proper clear space
- [ ] Pillar-specific components match the exact 5-Pillar color & icon mapping
- [ ] Zero Aanamalu (`#F1F76E`) text placed on white/light backgrounds
- [ ] Footer/contact info uses `TRACE (G A 2803)`, `Bay 06, TRACE Expert City, Maradana Road, Colombo 10, Sri Lanka`, and `www.trace.lk`
