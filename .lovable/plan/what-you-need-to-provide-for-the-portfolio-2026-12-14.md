# What you need to provide for the portfolio

## Short answer
You don't need to download or install any plugins or skills. I install all the animation and 3D tools myself. What I need from you is **content**: your work, images and, optionally, a custom 3D character.

## Tools I install myself (nothing for you to do)
- **3D engine** (Three.js with React Three Fiber and Drei): real 3D scenes, lighting and models in the browser
- **GSAP + ScrollTrigger**: cinematic scroll animations, pinned sections, text reveals
- **Lenis**: smooth, luxurious scrolling
- **Motion**: page transitions and micro-interactions

## What I need from you
1. **Projects (most important).** For your 4–6 best projects: title, year, your role, a short story (problem, process, result) and 3–6 images or videos each. Good picks: Adapt+, Aetherborn HUD, 82-0, yallastudy.sa, GameDev Campus.
2. **Your 3D work.** Renders or short clips from Blender. If you can, export 1–2 models as **.glb** files so visitors can rotate them on the site.
3. **Orbi, the character (optional upgrade).** The current Orbi is drawn in code. For a more premium look, model it in **Blender** (free) or **Spline** (free, easier), with simple animations such as idle, wave, walk and sleep. Then export it as a **.glb** file and upload it here.
4. **Links.** LinkedIn, Behance, Dribbble, GitHub, plus your CV PDF for a download button.
5. **Optional extras.** A short background music loop or UI sounds, a logo or monogram, and testimonials from clients.

## Optional connections
- **Figma** (through the Lovable desktop app). Lets me read your Figma case-study frames directly instead of you exporting images.
- **Contact form emails.** I can turn on Lovable Cloud so messages from the contact form reach your inbox. You don't need an account for this.

## Next steps once you approve
1. Build the portfolio pages: Home (3D hero with Orbi), Work, case study pages, About, Contact.
2. Use placeholder visuals until you upload your project images, then swap them in.
3. Replace the drawn Orbi with your 3D model whenever you send the .glb file.

## Technical details
- Packages: three, @react-three/fiber, @react-three/drei, gsap, lenis, motion.
- 3D scenes load only in the browser, so the first page view stays fast. Phones get a lighter version, and visitors with reduced motion get a calm fallback.
- Uploaded media is stored on Lovable's file hosting (CDN), not in the code.
