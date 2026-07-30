# Discover Sites Design System — Single Source of Truth

## Mission
Create implementation-ready, token-driven UI guidance for Discover sites that is optimized for consistency, accessibility, and fast delivery across marketing site.

## Brand Context
- **Product/Brand**: Discover sites
- **URL**: https://mobbin.com/discover/sites/latest
- **Audience**: Buyers, teams, and decision-makers
- **Product Surface**: Marketing site & Design reference library

## Style Foundations & Semantic Tokens

### Typography Tokens
- **Primary Font Family**: `saans, "saans Fallback", sans-serif`
- **Font Size Base**: `24px`
- **Font Weight Base**: `652`
- **Font Line Height Base**: `30px`
- **Font Size XS**: `12px`
- **Font Size SM**: `14px`
- **Font Size MD**: `16px`
- **Font Size LG**: `24px`

### Color Tokens
- `color.text.primary`: `#ffffff`
- `color.text.secondary`: `#adadad`
- `color.text.tertiary`: `#707070`
- `color.surface.base`: `#000000`
- `color.surface.strong`: `#141414`
- `color.surface.raised`: `#737373`

### Spacing Tokens
- `space.1`: `1px`
- `space.2`: `4px`
- `space.3`: `12px`
- `space.4`: `20px`
- `space.5`: `32px`
- `space.6`: `48px`

### Border Radius Tokens
- `radius.xs`: `12px`
- `radius.sm`: `24px`
- `radius.md`: `28px`
- `radius.lg`: `9999px`

### Motion Tokens
- `motion.duration.instant`: `150ms`
- `motion.duration.fast`: `300ms`

---

## Accessibility Criteria (WCAG 2.2 AA)
- Target: WCAG 2.2 AA Compliance
- **Keyboard-first interactions required**: All actionable elements must be reachable and triggerable via Keyboard (`Tab`, `Space`, `Enter`, `Esc`, `Cmd+K`).
- **Focus-visible rules required**: Distinct 2px focus ring with high contrast contrast.
- **Contrast constraints**: Primary text must exceed 4.5:1 ratio against surface backgrounds.

---

## Writing Tone
Concise, confident, implementation-focused.

---

## Non-Negotiable Rules

### Do
- Use semantic tokens (`var(--color-text-primary)`, `var(--radius-xs)`, etc.), not raw hex values.
- Every component must define states for default, hover, focus-visible, active, disabled, loading, and error.
- Component behavior must specify responsive and edge-case handling.
- Interactive components must document keyboard, pointer, and touch behavior.
- Accessibility acceptance criteria must be testable in implementation.

### Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.
- Do not ship component guidance without explicit state rules.

---

## QA Checklist
- [ ] Global CSS variables mapped in `/src/index.css`
- [ ] WCAG 2.2 AA contrast verified for `#ffffff`, `#adadad`, and `#707070` text on `#000000` / `#141414`
- [ ] Keyboard navigation and visible focus rings active on all links, buttons, inputs, and cards
- [ ] All interactive elements use `150ms` or `300ms` motion transitions
- [ ] Radius tokens strictly adhere to `12px`, `24px`, `28px`, `9999px`
