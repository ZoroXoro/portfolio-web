---
version: 1
slug: "src-app-site-page-tsx"
primary_target: "src/app/(site)/page.tsx"
related_targets: ["src/app/(site)/work/[slug]/page.tsx","src/app/(site)/certificates/page.tsx"]
---

# Surface brief: home (/)

Scope: the public portfolio home, project detail pages (/work/[slug]) and certificates (/certificates). Admin is out of scope and keeps its own look. Visitor mode: Experience. Audience: hiring managers for full-stack and AI roles first, prospective clients second, One Piece fans as a bonus read (PRODUCT.md). Action: open a project, contact, or download the resume. Proof: admin-published projects, the shipped live sites, resume, certificates. Constraint: projects come from the admin API; the site renders whatever it publishes. Theme: named homage to Roronoa Zoro (user's nickname) with original drawings and models only; no official One Piece art, logos or character likeness.

User decisions (2026-11-07): named homage; facts and swords share the first screen, intro under ~1.5s and skippable; the three swords map to the work (Wado Ichimonji = full-stack, Sandai Kitetsu = live client sites, Enma = AI side, the blade still being mastered); three, @react-three/fiber, @react-three/drei, gsap, lenis installed in frontend.

Memorable moment: scrolling into a section draws its blade from the saya on the rack.

## Direction contract

THESIS: The site is Zoro's dojo wall: three blades on a lacquered rack, each shipped project a wooden name plaque, each certificate a licence scroll. It refuses the dark-gradient anime portfolio with a floating model over a bento grid of glass cards.

OWN-WORLD: Committed kimono green owns the wall; lacquer black for the rack, header and footer; hinoki plaques carry project facts in sumi ink; sash vermilion only for the hanko seal and the drawn blade's mark; Wado white, Kitetsu crimson and Enma violet appear only on their own blades. Brushed display for ZORO and section titles, a plain grotesk for reading, condensed caps for labels. Plaques on cord and hooks, a tatami-proportion grid, shoji lattice dividers, cel-shaded blades with an inked outline. No glass, glow or gradients.

STORY: In one screen the visitor reads who Zoro is and what he builds and sees three swords on a rack. Scrolling draws each blade in turn: Wado opens the full-stack wall, Kitetsu the live-site plaques, Enma the AI wall still in training. They open a plaque, then contact or take the resume.

FIRST VIEWPORT: Left half: ZORO brushed at hero scale, the two-line statement, Contact and Resume as ruled actions, availability as a small hanko. Right half: the lacquered rack with the three 3D blades stacked, draggable, each named beneath with what it guards. Kimono-green wall, a tatami band along the bottom edge.

FORM: The Dojo Wall, position 6 on the ordered list, seed key 057c41d1. Raises: title cut by one slash on entry (Alphabet Storm); every blade has a readable DOM twin (Jacquard); cel-shaded inked blades, one ink line in 2D and 3D (Ligne Claire); scroll is the camera with smooth-scroll inertia and a reduced-motion still (Shader Portal); blank plaques mark the AI wall in training (Seven-Segment). Signature interaction: drag a blade to turn it; entering a section draws its blade and the wall slides open like a shoji.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
