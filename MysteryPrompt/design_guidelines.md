# Design Guidelines: Dark Mysterious Question Generator

## Design Approach
**Custom Dark Cinematic Horror Theme** - Following user's detailed specifications for a mysterious, scary, and cinematic Arabic experience with AI-generated strange questions.

## Core Design Principles
- **Dark-only interface** with horror/mystery aesthetic
- **Cinematic, slow movements** - nothing should feel rushed
- **Atmospheric and unsettling** - user enters a "dark portal" each time
- **Arabic-first** interface with RTL support throughout

## Color Palette
```
Primary Background: Pure black (#000000) with subtle noise texture
Secondary Background: Smoky dark gray (#0a0a0a, #1a1a1a)
Accent Colors:
  - Dark crimson red (#8B0000, #4a0000) for warnings/intensity
  - Cold steel blue (#1e3a5f, #0d1929) for mysterious elements
Fog/Mist: Semi-transparent whites/grays (rgba(255,255,255,0.03-0.08))
Text: Off-white (#e0e0e0) for body, pure white (#ffffff) for emphasis
```

## Typography System
**Headers/Titles:**
- Font: Cairo Black (Google Fonts) or Tajawal Heavy
- Sizes: 4xl-6xl for main title, 2xl-3xl for sections
- Letter-spacing: Slightly wide for dramatic effect
- Color: Pure white with subtle red/blue glow effects

**Body Text:**
- Font: Cairo Regular or Tajawal Regular
- Size: base to lg for readability
- Color: #e0e0e0 (soft white)
- Line-height: Generous for Arabic (1.8-2.0)

## Layout System
**Spacing:** Use Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
**Containers:** max-w-4xl for content, full-width for atmospheric backgrounds
**Direction:** RTL (right-to-left) for all Arabic content

## Page Structures

### Homepage
- **Hero Section:** Full viewport height (min-h-screen)
  - Massive centered title: "اضغط لتوليد سؤال غامض..."
  - Giant centered button: "توليد سؤال" with pulsing glow effect
  - Animated fog overlay moving slowly across screen
  - Particle effects or floating shadows in background

- **Question Display Area:**
  - Question appears in large text (text-2xl to text-3xl)
  - Entry animation: Fade from darkness with glitch distortion
  - Surrounded by subtle red/blue glow
  - "توليد سؤال آخر" button below with same styling

### About AI Page
- Dark gradient background
- Content in centered container (max-w-3xl)
- Section explaining AI generation with mysterious tone
- Animated code-like elements or matrix-style effects

### Scariest Questions Page
- Grid layout of question cards (2 columns on desktop)
- Each card: dark background with red accent border on hover
- Questions appear with staggered animation
- Auto-updates with new generated questions

### Contact Page
- Centered simple form (max-w-md)
- Dark input fields with glowing borders on focus
- Minimal design keeping horror aesthetic

## Component Library

### Buttons
- **Primary Button:**
  - Large size (px-12 py-6)
  - Dark background with red/blue gradient glow
  - Pulsing animation (subtle scale breathing effect)
  - On hover: Intensify glow, slight shake/glitch effect
  - Text: Bold white with letter-spacing

- **Secondary Button:**
  - Outlined style with glowing border
  - Transparent background
  - Border pulses on hover

### Question Display Card
- Dark semi-transparent background (rgba(0,0,0,0.8))
- Blurred backdrop effect
- Red glowing border (thin, 1-2px)
- Inner shadow for depth
- Padding: p-12 to p-16

### Navigation (if needed)
- Minimal top bar with semi-transparent dark background
- Logo on right (Arabic), minimal links on left
- Glowing underline on hover

## Visual Effects & Animations

### Background Effects
- **Fog Layer:** Slow-moving gradient overlay with opacity animation (10-20s duration)
- **Shadow Particles:** Floating dark shapes moving vertically
- **Noise Texture:** Subtle grain overlay on black background
- **Vignette:** Darkened corners for focus

### Interactive Effects
- **Mouse Parallax:** Background elements shift slightly (2-3% movement)
- **Dynamic Shadows:** Elements cast shadows that shift with cursor position
- **Hover States:** Glowing intensification, subtle scale (1.02x), color shift

### Transition Animations
- **Question Entry:**
  1. Fade in from opacity 0
  2. Simultaneous glitch effect (horizontal offset flicker, 0.3s)
  3. Glow pulse expanding from center
  - Total duration: 1-1.5s

- **Page Transitions:**
  - Fade through black (0.5s)
  - Optional: Brief screen glitch between pages

### Micro-interactions
- **Flicker Effect:** Random subtle opacity changes (0.95-1.0) on certain text elements
- **Breathing Glow:** Buttons and accents pulse slowly (3-4s cycle)
- **Typing Effect:** Questions can appear letter-by-letter (optional enhancement)

## Sample Generated Questions
```
"ماذا لو استيقظت ووجدت نسخة أخرى منك تقف أمامك؟"
"ماذا لو اختفت الألوان من العالم فجأة؟"
"ماذا لو كنت الوحيد الذي يستطيع سماع الأصوات القادمة من المستقبل؟"
"ماذا لو كانت المرايا تعكس نسخة بديلة من واقعك؟"
"ماذا لو كان كل شخص تقابله يعرف سرك الأعمق؟"
```

## Images
**No large images required** - Design relies on atmospheric CSS effects, gradients, and particle animations. Background is purely dark with fog/shadow effects generated via CSS/Canvas.

## Accessibility Considerations
- Maintain text contrast despite dark theme (WCAG AA minimum)
- Provide option to reduce motion for sensitive users
- Ensure Arabic text remains readable at all sizes
- Keyboard navigation for all interactive elements

## Technical Notes
- Use CSS custom properties for color theming
- Implement fog/particles using Canvas or CSS animations
- Optimize animation performance with transform/opacity only
- Preload Cairo font family to prevent layout shift