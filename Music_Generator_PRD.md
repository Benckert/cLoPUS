# Product Requirements Document: Aurea

## Generative Audio-Visual Ambient Experience — Rooted in Sacred Geometry & Cymatics

**Version:** 3.0
**Date:** March 9, 2026
**Author:** Kristoffer Benckert
**Status:** Draft — All Major Decisions Finalized

---

## Decision Log

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Working title | **Aurea** (alternatives: Eos, Resonans) | Latin for "the golden section." Warm, feminine, directly references φ — the mathematical backbone of the visual language. |
| Team | Solo developer, AI-assisted | Scope and complexity calibrated accordingly |
| Platform | Desktop + mobile, equal priority | Broader reach; mobile audio/WebGL constraints accepted |
| Framework | React 18+ | Familiarity, ecosystem, strong AI tooling support |
| Visual engine | PixiJS + 2D GLSL shaders | 2D-focused, lighter than Three.js, good shader support, matches current skill level |
| Audio engine | Tone.js + sample kits | Best balance of synthesis power and development speed |
| Visual philosophy | Sacred geometry, phyllotaxis, golden ratio, cymatics | Natural mathematical patterns as the visual foundation — not arbitrary aesthetics |
| Interaction model | Generative/ambient with language-agnostic Living Glyphs + node-based patching | Artistic, non-conventional — the core differentiator |
| Controls | Language-agnostic Living Glyphs (no text labels) | Sacred geometry icons that animate to communicate parameter state. Universally readable. |
| Presets | AI-generated configurations | Scalable content creation for a solo dev; manually curated for quality |
| Backend | Supabase | Existing experience, generous free tier, auth + DB + storage in one |
| Hosting | Vercel | React-native deployment, good free tier, edge functions |
| Social features | Deferred to Phase 4 | Focus on the core creation experience first |
| Sharing | Seed-based URLs (client-side encoding) | Encodes generative state so others can experience the same ambiance. No server required. |
| Timeline | No hard deadline | Quality-driven, AI-accelerated development |

---

## 1. Executive Summary

Aurea is a web-based generative ambient music and visual art experience. Users shape evolving soundscapes through abstract, language-agnostic controls — Living Glyphs based on sacred geometry — while PixiJS renders real-time visuals rooted in cymatics, phyllotaxis, and the golden ratio. The experience is closer to tending a garden than playing an instrument: you set conditions, adjust parameters, and watch the system evolve through patterns drawn from nature itself.

The visual language isn't decorative. Cymatics demonstrates that sound physically creates geometric patterns in matter. Phyllotaxis follows Fibonacci sequences converging on φ. Sacred geometry encodes these same harmonic proportions. These are different expressions of the same underlying mathematics — and Aurea makes that relationship interactive. The audio generates the geometry. The geometry is the visualization of the sound.

Every state can be encoded as a shareable seed URL, so others can enter the same living, evolving experience.

**What this is not:** a beat-maker, DAW, or step sequencer. Aurea is a contemplative tool for creating ambient soundscapes with synchronized visuals rooted in the mathematics of nature.

---

## 2. Problem Statement

Generative music tools (Generative.fm, Endel, Brain.fm) are passive — you press play and listen. The user has no creative agency. Creative music tools (Ableton, Chrome Music Lab) sit at the other extreme: they demand musical literacy and give you precise control you may not want.

There's a gap for something in between. A tool where you are genuinely creating, but through abstract, intuitive gestures rather than musical notation. Where the output is both sonic and visual. Where the experience itself — the act of shaping — is as rewarding as the result.

**Key problems addressed:**

- Generative music apps offer no creative participation — they're sophisticated playlists
- Music creation tools demand musical literacy and precise, technical input
- Audio-reactive visualizers are disconnected from creation (they respond to existing music, they don't co-create)
- No accessible tool lets non-musicians create ambient soundscapes they can call their own
- The deep connection between sound, geometry, and natural form (cymatics, sacred geometry, the golden ratio) is well-documented in art and science but has never been made into an interactive, generative creative tool
- The browser is underutilized as a platform for immersive audio-visual experiences

---

## 3. Target Audience

### Primary: Digital Art & Experience Seekers (ages 18–35)

People drawn to generative art, ambient music, meditation apps, and immersive digital experiences. They value aesthetics, mood, and the feeling of creating something unique — even if they can't play an instrument. They share visual content on social media and appreciate things that feel distinctive.

### Secondary: Ambient Music Enthusiasts

Listeners of artists like Brian Eno, Nils Frahm, Tycho, and Stars of the Lid who want to create their own ambient textures rather than just consume them. They're not looking for a DAW — they want a creative sandbox with a low floor and high ceiling.

### Tertiary: Creative Coders & Visual Artists

People familiar with Processing, TouchDesigner, or p5.js who are interested in the intersection of generative audio and visuals. They'd appreciate the node-based patching system as a more accessible entry point than writing code from scratch.

### Edge Cases

- Meditation and focus app users who want customizable ambient soundscapes
- Streamers looking for unique background ambiance
- Educators demonstrating generative systems, audio-visual relationships, or creative coding concepts
- Installation artists creating ambient pieces for physical spaces

---

## 4. Product Vision & Principles

### Vision

Create a space where anyone can shape ambient soundscapes and living visual art through intuition rather than technical skill — and share that experience with a single link.

### Design Principles

1. **Rooted in nature's mathematics.** The visual language emerges from the same harmonic relationships that govern phyllotaxis, cymatics, and sacred geometry. The connection between sound and visual should feel inevitable, not decorative.
2. **Abstract over literal.** Controls should feel artistic, not technical. The interface should feel like a canvas, not a control panel. No text labels — Living Glyphs communicate through form.
3. **Sound and sight are one.** Audio and visuals are a single unified generative system. Changing one always affects the other. Cymatics is the philosophical proof: sound literally creates geometry.
4. **Generative means alive.** The output evolves on its own. The user shapes the system's behavior, not individual notes. Nothing should feel static or looping.
5. **Depth through exploration, not documentation.** There is no manual. Users discover what controls do by experimenting. Surprising, beautiful results should emerge naturally.
6. **Every state is shareable.** Any moment can be captured as a seed and shared. The recipient doesn't see a recording — they enter the same living experience.
7. **Performance is invisible.** 60fps visuals and low-latency audio are table stakes. The technology should never be noticeable — only the experience.

---

## 5. Core Features

### 5.1 Generative Sound Engine

**[DECIDED: Tone.js + Samples]**

An ambient music generation system that produces evolving soundscapes based on user-configured parameters and generative rules.

**Requirements:**

- Built on Tone.js with the Web Audio API
- Generative composition engine producing evolving ambient music:
  - Layered drone/pad textures using Tone.js synthesizers (AM, FM, and subtractive synthesis)
  - Melodic fragments generated algorithmically within user-selected scales and modes
  - Rhythmic elements from sample kits (subtle percussion, found sounds, textural hits) triggered by probabilistic sequencing
  - Ambient texture layers (field recordings, noise, atmospheric samples)
- Six user-adjustable abstract parameters mapping to underlying audio settings:
  - **Warmth** → filter cutoff + resonance + reverb wet/dry
  - **Tension** → dissonance level + scale mode (major ↔ minor ↔ chromatic) + distortion
  - **Density** → number of active voices + note frequency + layer count
  - **Movement** → tempo + LFO rates + panning speed + delay feedback
  - **Chaos** → randomness/probability of note generation + parameter drift + sample trigger randomness
  - **Space** → reverb size + delay time + stereo width
- Real-time audio effects chain: reverb, delay, filter, chorus, distortion (always active, driven by the abstract controls)
- Audio analysis pipeline outputting FFT data, amplitude, spectral centroid, and onset detection to the visual engine at 60fps
- Deterministic seed system: given the same seed + parameters, the generative engine produces the same evolution (using a seeded PRNG)

**Acceptance Criteria:**

- Audio latency from parameter change to audible difference: < 50ms
- At least 8 simultaneous synthesis voices + 4 sample layers without audible glitches
- No audible repetition within a 5-minute window
- Same seed + same parameters + same app version = identical output (within floating-point tolerance)

---

### 5.2 Visual Engine

**[DECIDED: PixiJS + 2D Shaders | Sacred Geometry & Cymatics Foundation]**

A 2D shader-driven rendering system rooted in sacred geometry, phyllotaxis, the golden ratio, and cymatics. Visuals are tightly coupled to the audio — not as decoration, but as mathematically authentic representations of how sound relates to natural form.

**Philosophical Foundation:**

Cymatics demonstrates that sound physically creates geometric patterns in matter (sand, water, metal plates). The patterns that emerge — concentric rings, mandalas, hexagonal lattices — overlap significantly with sacred geometry: the Flower of Life, Metatron's Cube, Platonic solids. Phyllotaxis follows Fibonacci sequences converging on the golden ratio (φ). These are different expressions of the same underlying harmonic mathematics. Aurea makes that relationship interactive: the audio generates the geometry.

**Requirements:**

- Built on PixiJS with custom GLSL fragment shaders
- Visual output fills the entire viewport — the visuals ARE the interface background
- Five visual modes, each grounded in a specific mathematical/natural concept:

  - **Cymatics** — digital simulation of Chladni plate patterns. Audio frequencies directly determine the nodal patterns, just as on a physical vibrating plate. Bass = simple patterns with few nodes; treble = complex, intricate patterns. Amplitude controls vibration energy. This is the signature mode.

  - **Phyllotaxis spiral** — particles arranged in Fibonacci spiral patterns (the golden angle: ~137.5°). Particle count, size, and spiral tightness respond to audio parameters. New particles bloom outward from the center on musical onsets.

  - **Sacred geometry** — Flower of Life, Seed of Life, Metatron's Cube, Sri Yantra, and Vesica Piscis as animated, breathing line drawings. Audio amplitude controls the breathing (scale pulsing). Frequency bands illuminate different geometric layers. The geometry slowly evolves — circles subdivide, petals emerge, patterns nest within patterns.

  - **Golden ratio cascade** — recursive golden rectangles and spirals that subdivide and grow. Each subdivision triggers on a musical event. The spiral traces melodic movement. Rectangles fill with color based on harmonic content. *(Phase 2)*

  - **Fluid harmonics** — fluid simulation where audio drives the flow field. Vortices form at golden-ratio-spaced intervals. Viscosity and turbulence respond to Chaos and Movement parameters. *(Phase 2)*

- **Golden ratio as compositional principle:** φ should inform visual proportions across all modes — particle size ratios, spacing intervals, animation timing, and color balance.

- Audio-to-visual mapping system (applies across all modes):
  - Bass frequencies → large, slow structural movements + warm colors
  - Mid frequencies → medium-scale pattern morphing + shape transitions
  - High frequencies → fine detail, sparkle, and intricate nodal patterns
  - Amplitude → overall brightness, scale, and energy
  - Onset detection → bloom events (new geometry emerges, spirals expand, Chladni patterns shift)
  - Spectral centroid → color temperature (dark/warm ↔ bright/cool)
  - Harmonic content → geometric complexity (pure tones = simple geometry; rich harmonics = complex patterns)

- Five color palettes inspired by natural/sacred aesthetics:
  - **Cosmos** — deep indigo, gold, white (celestial)
  - **Earth** — amber, forest green, clay (organic)
  - **Void** — monochrome, black, silver (minimal)
  - **Aurora** — shifting greens, purples, cyan (atmospheric)
  - **Sacred** — gold, white, deep blue (inspired by illuminated manuscripts and temple art)

- Adaptive quality: detect device GPU capability and scale particle counts, shader complexity, and resolution accordingly

**Technical Notes on Cymatic Simulation:**

True cymatics simulation (solving the wave equation on a 2D plate) is computationally expensive. For real-time performance, use a lookup/interpolation approach: pre-compute Chladni patterns for a set of frequency ratios (using the formula `sin(n*π*x/L) * sin(m*π*y/L)` for rectangular plates, or Bessel functions for circular plates), then interpolate between them based on dominant audio frequency. This gives visually authentic results at shader-friendly performance.

**Acceptance Criteria:**

- 60fps on a 2022 mid-range laptop (integrated graphics)
- 30fps minimum on a 2022 mid-range phone
- At least 3 visual modes at launch (cymatics, phyllotaxis, sacred geometry), with architecture supporting easy addition of new modes
- Visual response to audio changes within 1 frame (< 16ms)
- Smooth transitions between visual modes (< 1 second crossfade)
- Cymatic patterns visually recognizable as authentic Chladni-like patterns (not random noise)
- Phyllotaxis spirals use the correct golden angle (137.507...°) and produce recognizable Fibonacci patterns

---

### 5.3 Interaction Layer: Living Glyphs + Node Patching

**[DECIDED: Language-agnostic Living Glyphs + node-based patching]**

The primary interface through which users shape the generative system. Deliberately abstract, artistic, and language-agnostic — no text labels. Parameters are communicated entirely through animated sacred geometry icons.

#### 5.3.1 Living Glyphs

Each parameter is represented by a **living glyph** — a small, animated icon that combines four visual layers:

1. **Base shape** — drawn from sacred geometry (Vesica Piscis, Seed of Life, golden spiral, etc.)
2. **Animated state** — the icon is a real-time micro-visualization of the parameter's current value
3. **Natural metaphor** — the animation language evokes a natural phenomenon (fire, wind, growth, echo)
4. **Abstract aesthetic** — the overall feel is runic/glyphic, not literal or illustrative

The glyphs function as both label and control. Dragging on a glyph changes its value, and the glyph's animation reflects the change immediately. No text is needed — the visual tells you what the parameter does and what it's currently set to.

**The Six Living Glyphs:**

| Parameter | Base Sacred Geometry | Animation Behavior | Natural Metaphor |
|---|---|---|---|
| **Warmth** | **Vesica Piscis** (two overlapping circles) | The overlap zone glows and pulses. At minimum: cool, dim, barely visible intersection. At maximum: the lens blazes with radiating warmth, emitting soft light rings. | Ember → Sun |
| **Tension** | **Tetrahedron projection** (triangular form, the simplest Platonic solid) | At minimum: soft, rounded equilateral triangle, gently breathing. At maximum: points sharpen into spikes, edges vibrate and fracture, internal lines appear like stress fractures. | Calm water → Cracking ice |
| **Density** | **Seed of Life → Flower of Life** (progressive circle pattern) | At minimum: a single circle. As density increases, circles multiply through the Seed of Life stages (1 → 7 → 19), packing tighter. At maximum: a full, luminous Flower of Life. | Single seed → Full bloom |
| **Movement** | **Golden spiral** (Fibonacci spiral) | At minimum: a static spiral outline. As movement increases: the spiral rotates, particles flow along its path, trails lengthen, the spiral arm extends outward. | Still pool → Whirlpool |
| **Chaos** | **Metatron's Cube** (the most complex sacred geometry figure) | At minimum: perfect geometric alignment, all vertices precisely placed. As chaos increases: vertices drift, lines wobble, symmetry fractures. At maximum: a beautiful ruin. | Crystal → Shattered glass |
| **Space** | **Concentric circles** (ripple pattern, evocative of radiating sound waves) | At minimum: tight, close-together circles, dense and contained. As space increases: circles expand outward, gaps widen, outer rings fade to transparency. | Drop in a pond → Infinite echo |

**Layout & Arrangement:**

- The 6 glyphs are arranged on the screen edges in a hexagonal pattern inspired by the Seed of Life (6 points around a center)
- The center of the screen is unobstructed — it belongs to the visuals
- On mobile: glyphs collapse into a curved arc at the bottom, expandable with a swipe
- On desktop: glyphs float at the periphery, repositionable by the user
- Spacing and sizing follow φ (golden ratio) proportions

**Interaction:**

- **Drag** on a glyph to change its value (vertical drag = increase/decrease)
- **Tap** a glyph to select it, then use a gesture area or scroll to fine-tune
- **Long-press** a glyph to reveal a tooltip with the parameter name (the only text, temporary, for discoverability)
- **Pinch** between two glyphs to create an XY pad linking those two parameters *(stretch goal)*
- All glyphs render at minimum 60x60px on any viewport (exceeds 44px accessibility minimum)

**Design Principles for the Glyphs:**

- They should feel like they belong in an ancient manuscript or a star chart — timeless, not trendy
- Line weight and glow should be consistent with the main visual engine aesthetic
- They should be beautiful at rest, not just when animated — someone should want to screenshot just the control layout
- Color follows the active color palette — the glyphs are part of the visual experience, not separate chrome

#### 5.3.2 Additional Controls

- Optional: XY pad areas where both axes map to different parameters (e.g., X = Warmth, Y = Tension)
- No numerical readouts by default — the glyphs communicate state through visual form
- Optional "details" mode for users who want exact values (toggle-able, shows small numeric readouts next to each glyph)

#### 5.3.3 Node-Based Patching System *(Phase 2)*

- A visual patching interface where users connect audio and visual parameters:
  - Nodes represent sources (oscillators, samplers, LFOs, audio analysis outputs), processors (effects, math operations, mappings), and destinations (visual properties, audio outputs)
  - Connections drawn by dragging between node ports
  - Allows custom audio-to-visual mappings beyond defaults (e.g., connect "bass amplitude" to "particle size" and "color hue")
- The node system is an advanced/optional layer — the Living Glyphs work independently
- Pre-built patches ship with each preset as starting configurations
- Node canvas supports zoom and pan with a minimap for orientation
- Touch-compatible on tablet-sized screens

**Acceptance Criteria:**

- A first-time user can create a pleasing ambient experience using only the Living Glyphs within 10 seconds of entering the studio
- Node system supports at least 20 simultaneous nodes without performance degradation
- All controls work with mouse/trackpad and touch input
- Controls remain usable at mobile viewport sizes (375px width minimum)

---

### 5.4 Preset System

**[DECIDED: AI-Generated]**

Starting configurations that demonstrate the range of the system and let users begin immediately.

**Requirements:**

- AI-generated presets, each bundling: generative engine parameters, node patch configuration, visual mode + color palette, and a descriptive name/mood tag
- Ten presets at launch, each pairing a sonic mood with a specific visual identity:

| Preset | Visual Mode | Color Palette | Mood |
|--------|------------|---------------|------|
| Deep Focus | Cymatics | Void | Concentrated, minimal |
| Ethereal Dream | Sacred Geometry | Aurora | Floating, iridescent |
| Dark Ambient | Fluid Harmonics* | Void | Heavy, atmospheric |
| Ocean Drift | Cymatics | Earth | Gentle, organic |
| Forest Morning | Phyllotaxis | Earth | Warm, growing |
| Cosmic Voyage | Golden Ratio Cascade* | Cosmos | Expansive, celestial |
| Temple | Sacred Geometry | Sacred | Reverent, golden |
| Bloom | Phyllotaxis | Aurora | Lush, unfolding |
| Resonance | Cymatics | Cosmos | Deep, vibrating |
| Entropy | Fluid Harmonics* | Void | Dissolving, chaotic |

*\* Fluid Harmonics and Golden Ratio Cascade are Phase 2 visual modes. These presets launch with a substitute mode (Cymatics or Sacred Geometry) and upgrade automatically when the modes become available.*

- Each preset produces a recognizably different experience
- Users can modify any preset and save as a custom configuration (Supabase if logged in, localStorage otherwise)
- Preset browser: visual cards with a thumbnail + mood label. Tapping plays a 5-second audio preview.
- Technical approach to AI generation:
  - Define a parameter schema (ranges, constraints, aesthetic rules)
  - Use an LLM to generate parameter sets given a mood description
  - Manually curate the outputs for quality
  - Ship as static JSON bundled with the app

**Acceptance Criteria:**

- At least 10 presets at launch, spanning distinct moods
- A user goes from landing page to generative soundscape in ≤ 2 interactions
- Custom presets persist across sessions

---

### 5.5 Seed-Based Sharing

**[DECIDED: Client-side seed URLs]**

Every generative state is encodable as a compact seed, shareable as a URL.

**Requirements:**

- The generative state is fully determined by: a random seed (integer), the six abstract parameter values, node patch configuration (if modified from preset default), visual mode + color palette, preset ID (if based on a preset), and app version identifier
- State is serialized into a compact format (base62-encoded JSON or custom binary) and embedded in the URL hash
- Shared URLs open the app directly into the generative experience — no landing page, only a brief "tap to begin" (for AudioContext)
- The recipient can modify the shared state and re-share as a new seed
- Share UI: a share button that copies the seed URL to clipboard, with optional preview text for social media

**Acceptance Criteria:**

- Seed URLs are < 2000 characters (fits in tweets, messages, QR codes)
- Same seed + same app version = identical audio-visual experience
- Share links load and begin playback within 3 seconds on a 4G connection

---

### 5.6 Social & Community Features

**[DECIDED: Deferred to Phase 4]**

Out of scope for the initial release. Documented for future phases:

- Public gallery of shared creations (browsable by mood/popularity)
- User accounts and profiles
- Remix chains with attribution
- Reactions / play counts
- Embeddable player widget

The seed-based sharing system (5.5) is the social MVP — it enables organic sharing with zero backend dependency.

---

## 6. User Flows

### 6.1 First-Time Visitor

1. User lands on the homepage
2. Full-viewport visual demo plays silently in the background (shader animation, no audio)
3. Minimal UI: "Aurea" wordmark, a one-line description, and a single CTA: **"Enter"**
4. User taps "Enter" → AudioContext is activated by this gesture
5. Preset selector appears — visual cards with mood labels, arranged as a constellation or flowing grid (not a conventional grid). Tapping plays a brief audio preview.
6. User selects a mood → full-screen generative experience begins immediately
7. Living Glyphs fade in gently around the screen edges. A single subtle animation on one glyph suggests: "try dragging"
8. User begins manipulating → the generative system evolves, audio and visuals shifting together
9. After 60 seconds, a share icon appears unobtrusively (no modal)

### 6.2 Returning User

1. User navigates to site or opens a saved/bookmarked URL
2. If logged in (Supabase): last session state is restored
3. If not: lands on the preset selector with "Last Session" available as a card (from localStorage)
4. Can access saved custom presets and node patches

### 6.3 Shared Seed Experience

1. Recipient opens a shared URL (e.g., `aurea.app/#s=Ab3xK9...`)
2. Minimal loading screen shows the visual mode thumbnail + mood label
3. Tap to begin → the exact generative experience plays
4. "Make it your own" button lets the recipient modify parameters
5. "Create from scratch" links to the preset selector

---

## 7. Information Architecture

```
Landing Page
├── Background visual demo (silent)
├── "Enter" CTA → Preset Selector
│   └── Select mood → Creative Studio
└── Minimal footer: About / GitHub / Contact

Creative Studio (full-screen, immersive)
├── Visual canvas (full viewport background)
├── Living Glyphs (6 glyphs, hexagonal arrangement at screen edges)
├── Node patcher (slide-out panel, Phase 2)
├── Toolbar (minimal, semi-transparent)
│   ├── Preset selector
│   ├── Visual mode picker
│   ├── Color palette picker
│   ├── Share (copy seed URL)
│   ├── Save (to account or localStorage)
│   └── Settings (quality, details mode, reduced motion)
└── [Phase 2+] Account / Login

Shared Experience (via seed URL)
├── Generative playback (full-screen)
├── "Make it your own" → Creative Studio with shared state
└── "Create from scratch" → Preset Selector
```

---

## 8. Technical Architecture

### 8.1 Frontend Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | React 18+ | Developer familiarity, strong AI tooling support, large ecosystem |
| Audio | Tone.js (wrapping Web Audio API) | High-level synthesis + scheduling + effects with low-level access when needed |
| Graphics | PixiJS 7+ with custom GLSL shaders | Lightweight 2D WebGL renderer, excellent shader support, good mobile performance |
| State | Zustand | Minimal boilerplate, performant subscriptions, works well with real-time data |
| Styling | Tailwind CSS | Utility-first, rapid UI development, small bundle with purging |
| Build | Vite | Fast HMR, ESM-native, React plugin, excellent DX |
| Routing | React Router (minimal) | Only 2–3 routes needed (landing, studio, shared experience) |
| Seed encoding | base62 or MessagePack + base64url | Compact URL-safe state serialization |
| Seeded PRNG | seedrandom | Deterministic random sequences for reproducible generative output |

### 8.2 Backend Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Platform | Supabase (hosted) | Auth, PostgreSQL, storage, edge functions — all-in-one, free tier sufficient for launch |
| Auth | Supabase Auth | Magic links + Google OAuth. No auth required to use the app; only for saving presets. |
| Database | Supabase PostgreSQL | User profiles, saved presets, usage analytics |
| Storage | Supabase Storage | Sample kits, user-exported audio (future) |
| Hosting | Vercel | React deployment, edge network, preview deployments, free tier |
| Domain | Custom domain on Vercel | aurea.app or aurea.audio (pending availability) |

### 8.3 Key Technical Considerations

- **Audio-visual sync:** Tone.js's Transport clock and `requestAnimationFrame` must be coordinated. Use `Tone.Draw.schedule()` to schedule visual updates aligned with audio events. Run FFT analysis via `Tone.Analyser` nodes feeding directly into the PixiJS render loop.
- **Seeded randomness:** Use seedrandom for all generative decisions — note selection, timing, visual particle placement. Tone.js scheduling must be deterministic: use Transport-relative timing, not wall-clock time. Pin the Tone.js version and include the app version in the seed format.
- **Mobile audio:** iOS Safari requires a user gesture to start AudioContext. The "Enter" button on the landing page serves this purpose. Audio scheduling behaves differently on iOS than desktop Chrome — test extensively.
- **Shader performance on mobile:** Keep fragment shaders simple on mobile — limit texture lookups, avoid complex branching. Use the PixiJS `Filter` system and profile on real devices. Provide a "low quality" mode that reduces resolution and shader complexity.
- **Bundle size:** Target < 200KB initial JS (gzipped), excluding audio samples. Code-split the node patcher and settings panel. Lazy-load sample kits after preset selection.
- **Offline capability (future):** The app is mostly client-side. A Service Worker could cache the shell + preset data for offline use. Not in scope for Phase 1.

---

## 9. Non-Functional Requirements

### Performance

- First Contentful Paint: < 1.5s
- Time to Interactive (generative playback starts): < 4s including preset selection
- Animation frame rate: 60fps on desktop, 30fps minimum on mobile
- Audio latency from parameter change to audible shift: < 50ms
- Initial bundle size (JS, gzipped): < 200KB excluding lazy-loaded assets

### Accessibility

- Full keyboard navigation for all controls (tab order, arrow keys for parameter adjustment)
- Screen reader announcements for state changes ("Warmth increased," "Visual mode changed to Sacred Geometry")
- Reduced motion mode: disables particle movement and complex animations, keeps color-only audio reactivity
- Controls meet minimum touch target size (60x60px, exceeding 44px WCAG guideline)
- High contrast toggle for control overlay on visuals
- Long-press tooltip on Living Glyphs provides text parameter names for screen readers and discoverability

### Browser Support

- Chrome 100+, Firefox 100+, Safari 16+, Edge 100+ (desktop)
- iOS Safari 16+, Chrome for Android (mobile)
- Graceful degradation: if WebGL is unavailable, show a static visual + audio-only experience with a message suggesting a supported browser
- **[OPEN]** WebGL2 vs WebGL1: PixiJS 7 uses WebGL2 by default with WebGL1 fallback. Shader compatibility needs testing.

### Security

- No sensitive user data collected beyond email (for optional accounts)
- Supabase Row Level Security (RLS) on all tables
- Rate limiting on auth endpoints via Supabase defaults
- Seed URLs contain no user-identifiable information
- Sample kits served from Supabase Storage with CDN caching

---

## 10. Success Metrics

Given this is a solo passion project, metrics are oriented toward engagement quality rather than growth volume.

| Metric | Target (Month 1) | Target (Month 6) |
|--------|------------------|------------------|
| Unique visitors / month | 500 | 5,000 |
| Avg. session duration | > 3 minutes | > 5 minutes |
| Seeds shared (URL copies) | 50 | 1,000 |
| Return visitor rate (7-day) | 15% | 25% |
| Presets saved by users | 20 | 500 |
| Lighthouse Performance | > 80 | > 90 |

### North Star Metric

**Average session duration.** If people are spending time shaping their soundscapes, the product is working. For a contemplative, ambient experience, time spent is the strongest signal of value.

---

## 11. Monetization (Future)

Not a priority. The initial release is entirely free with no paywalls or accounts required.

Possible future directions if the project gains traction:

- **Premium visual modes and sample packs** — additional content behind a one-time purchase or small subscription
- **High-quality export** — lossless audio, high-res video capture of the visual experience
- **API / embeddable widget** — let developers embed the Aurea engine in their own projects
- **Live mode** — full-screen kiosk mode optimized for projection in physical spaces (galleries, cafes, events)
- **Tip jar / "buy me a coffee"** — simplest viable approach

---

## 12. Phased Roadmap

### Phase 1 — Core Experience

*No fixed deadline. Quality-driven, AI-accelerated development.*

**Goal:** A working generative ambient experience with Living Glyphs, reactive visuals, and seed sharing.

- Generative sound engine (Tone.js): drones, pads, melodic fragments, ambient textures
- 6 Living Glyphs with sacred geometry base shapes, animated states, and natural metaphors
- Visual engine (PixiJS): 3 visual modes (cymatics, phyllotaxis spiral, sacred geometry)
- 3 color palettes (Cosmos, Earth, Void)
- 10 AI-generated presets (manually curated for quality)
- Seed-based sharing (client-side URL encoding)
- Responsive design (desktop + mobile, equal priority)
- Landing page → preset selector → studio flow
- Supabase project set up (auth + database schema ready for Phase 2)
- Deploy on Vercel

### Phase 2 — Depth & Node Patching

**Goal:** Advanced controls and customization for returning users.

- Node-based patching system (slide-out panel)
- 2 additional visual modes (golden ratio cascade, fluid harmonics)
- 2 additional color palettes (Aurora, Sacred) + user-customizable palettes
- XY pad interaction areas
- Custom preset saving (localStorage + Supabase for logged-in users)
- Optional account creation (Supabase Auth: magic link + Google)
- Performance profiling and optimization pass
- 10 more AI-generated presets

### Phase 3 — Polish & Expansion

**Goal:** Refinement, accessibility, and expanded content.

- Accessibility audit and implementation (keyboard nav, screen reader, reduced motion)
- Additional sample kits and synthesis textures
- Onboarding refinements based on user feedback
- Mobile-specific UX polish (gesture controls, layout optimizations)
- Offline support via Service Worker
- Open Graph meta tags for rich social previews of shared seeds
- Analytics (privacy-respecting, e.g., Plausible or Supabase-based)

### Phase 4 — Community (if traction warrants)

**Goal:** Social layer built on top of the sharing foundation.

- Public gallery of shared seeds
- User profiles showing shared creations
- Remix chains with attribution
- Reactions / listen counts
- Embeddable player widget

---

## 13. Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| PixiJS shader performance varies across mobile GPUs | Poor experience on some phones | High | Adaptive quality detection; maintain a "safe" low-complexity fallback; test on a range of real devices |
| iOS Safari audio scheduling quirks | Audio glitches, timing drift, or silence on iPhones | High | Use Tone.js's built-in iOS workarounds; require explicit user gesture before audio; dedicated iOS testing |
| Seeded PRNG determinism breaks across Tone.js versions | Shared seeds produce different output after updates | Medium | Pin Tone.js version; include app version in seed format; version-check on seed decode |
| Scope creep on node patching system | Phase 2 balloons in complexity | Medium | Define a minimal node set (≤ 12 types: 4 source, 4 processor, 4 destination); resist features before core works |
| Living Glyphs feel vague or unresponsive | Users don't understand what they're affecting | Medium | Strong visual feedback; audio changes perceptible within 50ms; long-press tooltips; user testing early |
| Solo developer burnout | Project stalls or is abandoned | Medium | No hard deadlines; each phase is independently shippable; Phase 1 is a complete product on its own |
| AI-generated presets lack musical quality | Presets sound generic or unpleasant | Medium | Manual curation pass on all presets; define aesthetic criteria; iterate with listening tests |
| Language-agnostic controls confuse first-time users | Users don't realize the glyphs are interactive | Medium | Subtle onboarding animation on first glyph; long-press tooltip fallback; test with non-technical users |

---

## 14. Naming

**Working title: Aurea** (Latin "aurea sectio" — the golden section)

Warm, golden, directly references the golden ratio (φ) — the mathematical backbone of Aurea's visual language. Sounds like a proper name, not a tech product. Beautiful to say in any language. No significant conflicts found in the audio/creative software space.

**Alternatives held in reserve:** Eos (Greek goddess of the dawn), Resonans (Swedish/Latin for resonance).

**Next step:** Verify domain availability (aurea.app, aurea.audio, aureasound.com) and basic trademark search.

### Names Explored & Set Aside

| Name | Reason set aside |
|------|-----------------|
| SoundCanvas | Conflicts with Roland's existing product line |
| Maia | Heavily trademarked in software (Microsoft, Clinical AI, multiple AI platforms) |
| Iris | Direct conflict with IRIS Audio Technologies (iris.audio) |
| Anima | Viable but less distinctive; used in unrelated software products |
| Harmonia, Theia, Urania, Circe, Flora, Nyx, Eos | Explored in the Greek/Roman feminine round |
| Galdr, Verdandi, Norna, Bifrost | Explored in the Norse mythology round; too Nordic for desired feel |
| Cymra, Forma, Nodal, Spira, Klang | Earlier rounds; lacked the mythological warmth of the shortlist |
| Kyma, Sigil, Velum, Tessera, Helica, Kairos | Strong concepts but didn't resonate as strongly |
| Sonara, Svara, Sphaera, Chrysa, Orbis, Tonalis | Extended exploration; viable but not selected |

---

## 15. Open Questions

1. **Domain & trademark:** Verify aurea.app / aurea.audio availability. Basic trademark search in audio/creative software categories.
2. **Audio licensing for sample kits:** Source from royalty-free libraries (Freesound.org, Splice open-source packs) or commission original recordings? Royalty-free is faster; original is more distinctive.
3. **User-generated content rights:** When users share a seed, who "owns" that generative composition? Need simple terms of use.
4. **WebGL2 vs WebGL1 fallback:** Test PixiJS 7's fallback behavior. If WebGL1 can't run the shaders, what's the graceful degradation path?
5. **Node patcher complexity cap:** How many node types in Phase 2? Proposal: ≤ 12 node types (4 source, 4 processor, 4 destination).
6. **Real-time collaboration:** Compelling but technically complex (WebRTC + state sync). Not planned — revisit if community demand emerges.
7. **AI for real-time generation:** Could a small ML model drive composition instead of rule-based algorithms? Likely too heavy for client-side today, but worth tracking.

---

## 16. Appendix

### A. Competitive Landscape

| Product | What it does | Gap Aurea fills |
|---------|-------------|-----------------|
| Generative.fm | Endless ambient music streams | Passive listening only — no creative input |
| Endel | AI-generated soundscapes for focus/sleep | Personalized but not creative — you don't shape the output |
| Chrome Music Lab | Simple browser-based music experiments | No ambient/generative mode; no reactive visuals |
| Patatap | Tap-triggered audio-visual bursts | No sustained generative system; novelty only |
| TouchDesigner | Professional audio-visual creation tool | Desktop software, steep learning curve, not web-based |
| p5.js / Sonic Pi | Creative coding for audio-visuals | Requires programming — Aurea replaces code with intuitive controls |
| Blob Opera | ML-based vocal harmonies | Single instrument, novelty; no ambient or generative depth |

### B. Inspirations

- **Ernst Chladni's plate experiments** (1787) — the origin of cymatics, showing that sound creates visible geometric patterns in matter
- **Hans Jenny's cymatics research** — coined the term "cymatics," documented how frequency and amplitude create complex, beautiful patterns in fluids and powders
- **Sacred geometry traditions** — the Flower of Life (Temple of Osiris, da Vinci's notebooks), Metatron's Cube, the Sri Yantra — geometric forms considered fundamental to creation across cultures
- **Fibonacci in nature** — phyllotaxis in sunflowers, pinecones, and nautilus shells; the golden angle (137.5°) as nature's optimal packing algorithm
- **Nigel Stanford's cymatics art** (Science vs. Music) — modern demonstration of sound creating visual patterns
- Brian Eno's generative music philosophy and concept of music as a living system
- Ryoji Ikeda's data-driven audio-visual installations
- TeamLab's immersive, participatory digital art
- The visual language of Milkdrop (Winamp) and Electric Sheep
- Teenage Engineering's philosophy: tools should be playful and beautiful
- Bret Victor's "Inventing on Principle" — direct manipulation interfaces where every action has an immediate visible result
- The concept of "tending" from gardening games — patient, evolving creation

### C. Abstract Parameter Mapping Reference

| Abstract Parameter | Underlying Audio Properties | Visual: Cymatics | Visual: Phyllotaxis | Visual: Sacred Geometry |
|---|---|---|---|---|
| Warmth | Filter cutoff ↑, resonance ↑, reverb wet ↑, high-freq rolloff | Softer nodal boundaries, amber/red tones, gentler vibration | Larger, rounder particles, warm golden glow | Thicker lines, warm colors, gentle breathing pulse |
| Tension | Dissonance ↑, chromatic bias, distortion ↑, attack ↓ | Sharp nodal lines, high-contrast patterns, jagged boundaries | Tighter spirals, angular particles, cool colors | Fragmented geometry, sharper angles, flickering intersections |
| Density | Voice count ↑, note frequency ↑, layer count ↑ | More complex Chladni patterns (higher mode numbers) | More particles in the spiral, tighter packing | More nested circles, deeper recursive layers |
| Movement | Tempo ↑, LFO rate ↑, panning ↑, delay feedback ↑ | Faster mode transitions, oscillating patterns | Spiral rotation speed ↑, outward bloom rate ↑ | Rotation speed ↑, geometry unfolding/folding faster |
| Chaos | Note randomness ↑, parameter drift ↑, probability variance ↑ | Pattern instability, mode-jumping, interference effects | Deviations from golden angle, irregular spacing | Geometry breaking apart, asymmetry, glitch-like fractures |
| Space | Reverb size ↑, delay time ↑, stereo width ↑, high-freq decay ↑ | Pattern scale expands, nodes spread, edges fade | Spiral expands outward, particles drift further apart | Geometry scales up, outer rings fade into mist |

### D. Mathematical Foundations Reference

**Chladni Pattern Formula (Rectangular Plate):**
`z(x,y) = A * (cos(n*π*x/L) * cos(m*π*y/L) - cos(m*π*x/L) * cos(n*π*y/L))`
Where n and m are mode numbers (driven by audio frequency), L is the plate dimension, and A is amplitude. Nodal lines (where z = 0) form the visible pattern.

**Chladni Pattern Formula (Circular Plate):**
Uses Bessel functions: `J_n(k*r) * cos(n*θ)` — more computationally expensive but produces the classic circular cymatics patterns. Can be approximated with lookup tables for real-time use.

**Golden Angle (Phyllotaxis):**
`θ = 360° / φ² ≈ 137.507764°` where φ = (1 + √5) / 2 ≈ 1.618034
Each new particle is placed at this angular offset from the previous one, at a radius of `r = c * √n` (where n is the particle index and c is a scaling constant). This produces the Fibonacci spiral pattern seen in sunflowers.

**Fibonacci Sequence & Visual Scaling:**
Element sizes, timing intervals, and spacing can follow the Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, 21...) or be scaled by φ to create naturally harmonious proportions.

**Sacred Geometry Construction:**

- **Vesica Piscis:** Intersection of two circles of equal radius, where each passes through the other's center. Height-to-width ratio: √3:1.
- **Seed of Life:** 7 overlapping circles arranged in sixfold symmetry.
- **Flower of Life:** 19 overlapping circles in the same pattern, extended.
- **Metatron's Cube:** Connecting the centers of the 13 circles in the Fruit of Life pattern — contains projections of all 5 Platonic solids.

**Cymatics-to-Frequency Relationship:**
On a physical Chladni plate, pattern complexity increases with frequency. Low frequencies produce simple patterns (2–4 nodal lines); high frequencies produce intricate, mandala-like patterns. This relationship should be preserved in the digital simulation: bass → simple geometry, treble → complex geometry.

### E. Glossary

| Term | Definition |
|------|-----------|
| ADSR | Attack, Decay, Sustain, Release — the four stages of a sound's volume envelope |
| Chladni pattern | The geometric pattern formed by particles on a vibrating plate at a specific resonant frequency |
| Cymatics | The study of visible sound — how acoustic vibrations create geometric patterns in physical media |
| FFT | Fast Fourier Transform — algorithm for extracting frequency data from audio signals |
| Fibonacci sequence | 1, 1, 2, 3, 5, 8, 13, 21... — each number is the sum of the two before it. Consecutive ratios converge on φ |
| Flower of Life | A sacred geometry figure of 19 overlapping circles in sixfold symmetry, found across ancient cultures |
| GLSL | OpenGL Shading Language — programming language for writing GPU shaders |
| Golden angle | ~137.5° — the angle of divergence in phyllotaxis; derived from dividing a circle by φ² |
| Golden ratio (φ) | ≈ 1.618034 — a mathematical ratio found throughout nature, art, and architecture. Also known as the divine proportion |
| LFO | Low Frequency Oscillator — a slow oscillator used to modulate parameters over time |
| Living Glyph | An animated sacred geometry icon that serves as both label and control for a parameter in Aurea |
| Metatron's Cube | A sacred geometry figure containing projections of all five Platonic solids |
| Nodal line | On a vibrating plate, a line where the surface doesn't move — the visible lines in a Chladni pattern |
| Phyllotaxis | The arrangement of leaves, seeds, or petals in plants, typically following Fibonacci spiral patterns |
| PRNG | Pseudorandom Number Generator — an algorithm that produces deterministic "random" sequences from a seed |
| Sacred geometry | Geometric patterns and proportions considered fundamental to the structure of the universe across traditions |
| Seed | A value that initializes a PRNG, ensuring reproducible generative output |
| Spectral centroid | The "center of mass" of a sound's frequency spectrum — roughly indicates perceived brightness |
| Vesica Piscis | The almond-shaped intersection of two equal circles, fundamental to sacred geometry construction |
| WebGL | Web Graphics Library — browser API for GPU-accelerated 2D and 3D rendering |
| Web Audio API | Browser API for real-time audio processing, synthesis, and analysis |
