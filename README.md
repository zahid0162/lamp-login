# Oriel — Interactive Hanging Lamp Login

A cinematic, interactive login experience built with React, TypeScript, and Tailwind CSS. The interface opens inside a dark room with a hanging pendant lamp on the left side; pulling its braided cord progresses through realistic lighting stages to reveal the navigation bar, workspace introduction, and glassmorphic login interface.

## Interactive Lighting Sequence

1. **Stage 1 — Darkness (Lamp Off)**
   - Opens in a deep charcoal room where only the hanging pendant lamp and its weighted pull cord are visible.
   - The login form and navigation remain hidden and inaccessible from keyboard navigation until illuminated.

2. **Stage 2 — First Pull (Warm Amber Glow)**
   - Clicking, tapping, or dragging the pull rope downward stretches the cord, triggers a damped pendulum swing on the lamp shade, and ignites a warm yellow tungsten bulb with localized radial illumination and a downward light cone.
   - The login card remains hidden at this stage.

3. **Stage 3 — Second Pull (Room Illumination & Login Reveal)**
   - Pulling the rope a second time shifts the lamp to cool white-blue lighting, expands a radial light wave across the room from the bulb, and smoothly reveals the navigation bar, editorial copy, and glassmorphic login card.

4. **Continued Pulls — Lighting & Theme Cycling**
   - Once the room is lit, each additional pull cycles the lamp color and the entire page theme across four palettes:
     - **Cool Arctic** (dark midnight slate + cool ice-blue illumination)
     - **Warm Amber** (deep espresso-stone + golden tungsten glow)
     - **Studio Daylight** (bright light-mode gallery + crisp white daylight)
     - **Botanical Emerald** (deep forest slate + soft mint-emerald glow)
   - Use **Turn Off Light** in the top navigation bar at any time to return to the initial dark room.

## Features

- **Physics-Inspired Rope Interaction**: Supports pointer click, downward/angled drag with rubber-band resistance, touch gestures on mobile devices, and keyboard activation (`Enter`, `Space`, or `ArrowDown`).
- **Authentication Views**:
  - Sign In with email/username, password show/hide toggle, Remember Me checkbox, and validation feedback.
  - Create Account (Sign Up) and Forgot Password recovery flows.
  - Google Workspace sign-in button and active session confirmation state.
- **Responsive & Accessible**: Adapts cleanly across desktop, tablet, and mobile viewports, announces lighting stage transitions via `aria-live`, and respects `prefers-reduced-motion`.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons

## Project Structure

```text
src/
├── App.tsx                     # Stage state machine, layout, info dialogs
├── index.css                   # Tailwind CSS setup and lamp/rope keyframes
├── main.tsx                    # React entry point
├── types/
│   └── lamp.ts                 # LampStage, AuthView, and LightTheme definitions
└── components/
    ├── HangingLamp.tsx         # SVG pendant lamp, swing physics, draggable pull cord
    ├── RoomLighting.tsx        # Multi-layered radial glows, cones, and room backdrops
    ├── Navbar.tsx              # Stage 3 header navigation and Turn Off Light action
    └── LoginCard.tsx           # Glassmorphic Sign In, Sign Up, and Reset Password card
```

## Getting Started

Install dependencies and start the local development server on port `3000`:

```bash
npm install
npm run dev
```

### Available Scripts

- `npm run dev` — Start the Vite development server (`http://localhost:3000`)
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`)
