# KodNest Premium Build System — Design System

## Core Principles
1. **Academic Premium**: Use serif fonts for headings and clean sans-serif for UI.
2. **Minimalist Luxury**: No excessive shadows. Use borders and subtle backgrounds.
3. **Build Track Gating**: Progressive disclosure of steps based on artifact verification.
4. **Tool-First**: High visibility for integration tools (Lovable, GitHub).

## Color Palette
- **Accent**: #8B0000 (Oxford Red)
- **Background**: #F7F6F3 (Sandstone)
- **Text**: #111111 (Onyx)
- **Success**: #4A7C59 (Hunter Green)

## Layout System
- **Top Bar**: Global navigation and step tracking (64px).
- **Secondary Panel**: Build tools and status tracking (30% width).
- **Main Workspace**: Concentrated work area (70% width).
- **Proof Footer**: Navigation and artifact verification (80px).

## Gating System
- Storage Keys: `rb_step_X_artifact`
- Logic: `Next` button disabled if current step artifact is missing.
- Verification: User-asserted via 'It Worked' toggle in Build Panel.
