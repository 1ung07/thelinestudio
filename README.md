# THE LINE Studio React Build

React rebuild of `thelinestudio.com` using Vite, `react-router-dom`, GSAP, Lenis, and SCSS.

## Stack

- React
- Vite
- `react-router-dom`
- GSAP
- `gsap/ScrollTrigger`
- `gsap/MotionPathPlugin`
- Lenis
- SCSS

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Project structure

```text
src/
  components/
    CustomCursor/
    Footer/
    Header/
    Logo/
    Nav/
  pages/
    About/
    Blog/
    Contact/
    Entertainment/
    Home/
    Podcast/
    Shop/
    Work/
  sections/
    about/
    blog/
    contact/
    entertainment/
    home/
    podcast/
    shop/
    work/
  utils/
    index.js
```

## Routing

Routes are defined in [src/App.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/App.jsx).

- `/`
- `/work`
- `/work/:slug`
- `/entertainment`
- `/about`
- `/blog`
- `/blog/:slug`
- `/podcast`
- `/contact`
- `/shop`

## Animation system

The project animation layer is split into four parts:

1. Global smooth scroll
2. Global page transition
3. Shared component animation
4. Page and section animation

### 1. Global smooth scroll

Lenis is initialized in [src/App.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/App.jsx).

- `window.__theLineLenis` stores the Lenis instance
- GSAP ticker drives Lenis with `lenis.raf(...)`
- `ScrollTrigger.update` runs on Lenis scroll
- Lenis is paused during route transitions and restarted after the transition completes

### 2. Global page transition

The page transition also lives in [src/App.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/App.jsx), with base transition styles in [src/index.css](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/index.css).

Current behavior:

- internal link clicks are intercepted at document level
- the current page is captured into a leaving "ghost" layer
- live `video` and `audio` are paused before navigation
- cloned videos are replaced with static placeholders in the ghost layer
- the live current frame is hidden immediately after capture
- the next page mounts into a fixed entering layer
- GSAP animates:
  - entering page from below with tilt
  - leaving page upward with tilt
  - dark overlay fade during handoff
- `ScrollTrigger.refresh()` and `ScrollTrigger.update()` run after transition completion

Important classes:

- `.route-stage`
- `.route-frame`
- `.route-frame--current`
- `.route-frame--entering`
- `.route-frame--ghost`
- `.transition-overlay`

### 3. Shared component animation

#### Header / nav

Files:

- [src/components/Header/Header.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/components/Header/Header.jsx)
- [src/components/Header/Header.scss](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/components/Header/Header.scss)
- [src/components/Nav/Nav.scss](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/components/Nav/Nav.scss)

Behavior:

- desktop email swap on location hover
- mobile nav panel rotates and slides in
- mobile nav inner wrapper has delayed secondary motion
- active nav item uses red dot / active state styling

#### Custom cursor

Files:

- [src/components/CustomCursor/CustomCursor.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/components/CustomCursor/CustomCursor.jsx)
- [src/components/CustomCursor/CustomCursor.scss](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/components/CustomCursor/CustomCursor.scss)

Behavior:

- GSAP ticker follows pointer position
- optional rotation based on horizontal position
- supports label mode and image-preview mode
- currently used mainly on work and podcast-related interactions

#### Footer

Files:

- [src/components/Footer/Footer.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/components/Footer/Footer.jsx)
- [src/components/Footer/Footer.scss](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/components/Footer/Footer.scss)

Behavior:

- reveal animation when footer enters viewport
- large footer mark moves with scroll
- "Let's Talk" hover animation shifts text and arrow independently
- link underline / text hover interactions

## Page-by-page animation details

### Home

Files:

- [src/sections/home/Hero/Hero.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/home/Hero/Hero.jsx)
- [src/sections/home/Intro/Intro.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/home/Intro/Intro.jsx)
- [src/sections/home/FeaturedWork/FeaturedWork.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/home/FeaturedWork/FeaturedWork.jsx)
- [src/sections/home/AboutPreview/AboutPreview.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/home/AboutPreview/AboutPreview.jsx)
- [src/sections/home/Clients/Clients.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/home/Clients/Clients.jsx)
- [src/sections/home/Reel/Reel.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/home/Reel/Reel.jsx)
- [src/sections/home/NewsPreview/NewsPreview.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/home/NewsPreview/NewsPreview.jsx)

Animation breakdown:

- Hero
  - hero video figure enters from below with rotation reset
  - red acetate layer and logo wrapper rotate and slide during scroll
  - figure scales slightly during scroll
- Intro
  - title and copy reveal on scroll
  - section shifts subtly as user moves downward
- Featured Work
  - cards are pinned / staged as sequential reveal layers
  - title, CTA, image wrapper, and media are animated independently
  - work media scales while cards become active
- About Preview
  - text reveal on scroll
  - staggered awards / image movement
  - desktop and mobile use different GSAP matchMedia behavior
- Clients
  - slashes and logo wrappers stagger in
- Reel
  - poster/video card reveal
  - text and metadata reveal
  - modal-style player open/close animation for the showreel
- News Preview
  - section copy reveal
  - news cards reveal on scroll
  - image parallax / scale treatment

### Work

Files:

- [src/sections/work/WorkSection/WorkSection.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/work/WorkSection/WorkSection.jsx)
- [src/sections/work/WorkSection/WorkSection.scss](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/work/WorkSection/WorkSection.scss)

Animation breakdown:

- filter controls reveal in
- grid mode cards animate up with rotation and opacity
- work thumbnails start slightly oversized and settle in
- list mode items reveal with stagger
- custom cursor preview is tied into work interactions
- desktop hover states animate metadata, dots, and thumbnails

### Entertainment

Files:

- [src/sections/entertainment/EntertainmentSections/EntertainmentSections.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/entertainment/EntertainmentSections/EntertainmentSections.jsx)

Animation breakdown:

- hero entrance timeline
- intro copy reveal
- originals lists reveal in staggered batches
- figures and blocks slide / fade into place
- section-level `ScrollTrigger.refresh()` after mount

### About

Files:

- [src/sections/about/AboutSections/AboutSections.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/about/AboutSections/AboutSections.jsx)
- [src/sections/about/AboutSections/AboutSections.scss](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/about/AboutSections/AboutSections.scss)

Animation breakdown:

- hero content reveal
- tilted studio card intro motion
- behind-the-line copy reveal
- intro carousel figures parallax in at different speeds
- process items animate upward with individual timing
- process hover acetate cards animate on desktop
- reel section reveal and player open state
- services cards reveal with image movement
- team words / dots animate in sequence
- late-page sections refresh `ScrollTrigger` after layout settles

### Feed / Blog

Files:

- [src/sections/blog/BlogSections/BlogSections.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/blog/BlogSections/BlogSections.jsx)
- [src/sections/blog/BlogSections/BlogSections.scss](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/blog/BlogSections/BlogSections.scss)

Animation breakdown:

- hero / featured article reveal
- featured media motion
- article list items reveal on scroll
- load / scroll controls animate on hover
- image blur / scale hover treatment

### Podcast

Files:

- [src/sections/podcast/PodcastSections/PodcastSections.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/podcast/PodcastSections/PodcastSections.jsx)
- [src/sections/podcast/PodcastSections/PodcastSections.scss](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/podcast/PodcastSections/PodcastSections.scss)

Animation breakdown:

- hero figure reveal
- episodes intro timeline
- season lists reveal as blocks on scroll
- hover highlight bar tracks active row
- preview image swaps based on hovered episode
- audio preview playback is controlled in component state
- row opacity / equalizer states respond to hover and play state

### Contact

Files:

- [src/sections/contact/ContactSections/ContactSections.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/contact/ContactSections/ContactSections.jsx)
- [src/sections/contact/ContactSections/ContactSections.scss](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/contact/ContactSections/ContactSections.scss)

Animation breakdown:

- contact hero intro reveal
- pinned drift / layered foreground motion
- large reach-out copy reveal
- detail card image and text reveal
- jobs artwork parallax
- FAQ header, image, and accordion section reveal
- link hover underlines on desktop

### Shop

Files:

- [src/sections/shop/ShopSections/ShopSections.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/shop/ShopSections/ShopSections.jsx)

Animation breakdown:

- intro reveal for Gumroad and Editions modules
- desktop GSAP motion-path loop for Gumroad product figures
- rotating path / orbit behavior using `MotionPathPlugin`
- supporting spin timeline for floating assets

## Media and interaction notes

### Video usage

Videos are registered in [src/utils/index.js](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/utils/index.js).

Main uses:

- home hero
- home featured work
- home reel
- about reel
- work page cards

During route transitions:

- live media is paused
- ghost layer media is replaced by poster images or blank placeholders

### Audio usage

Podcast preview audio is controlled in [src/sections/podcast/PodcastSections/PodcastSections.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/sections/podcast/PodcastSections/PodcastSections.jsx).

- only one preview should play at a time
- current audio is paused when another episode is previewed
- audio is stopped on cleanup

## Where to edit animation

- Global route transition: [src/App.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/App.jsx)
- Global transition layer styles: [src/index.css](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/index.css)
- Footer CTA / reveal: [src/components/Footer/Footer.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/components/Footer/Footer.jsx)
- Custom cursor: [src/components/CustomCursor/CustomCursor.jsx](c:/Users/Lenevo/Downloads/theline/thelinestudio/src/components/CustomCursor/CustomCursor.jsx)
- Home page animation: `src/sections/home/*`
- Work page animation: `src/sections/work/*`
- Entertainment page animation: `src/sections/entertainment/*`
- About page animation: `src/sections/about/*`
- Feed page animation: `src/sections/blog/*`
- Podcast page animation: `src/sections/podcast/*`
- Contact page animation: `src/sections/contact/*`
- Shop page animation: `src/sections/shop/*`

## Notes

- The preloader has been removed from the React build.
- The site uses section-scoped GSAP contexts heavily, so each page should keep its own cleanup local.
- If a page animation stops after route change, check:
  - `ScrollTrigger.refresh()`
  - route remount key behavior in `App.jsx`
  - whether the section uses `gsap.context(...)` correctly

