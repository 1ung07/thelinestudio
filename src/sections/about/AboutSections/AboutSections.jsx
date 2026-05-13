import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCursor } from "../../../components/CustomCursor/CustomCursor";
import assets from "../../../utils";
import "./AboutSections.scss";

const introImages = [
  assets.images.aboutIntroOne,
  assets.images.aboutIntroTwo,
  assets.images.aboutIntroThree,
  assets.images.aboutIntroFour,
  assets.images.aboutIntroFive,
  assets.images.gorillazMountainHero,
];

const processItems = [
  {
    subtitle: "Ideas",
    title: "A great idea",
    hoverTitle: "The starting point",
    image: assets.images.aboutProcessIdeas,
    copy:
      "We’ve realised that the projects that reach the furthest start with a top-notch idea. The kind you can riff on endlessly, sparking even more great ideas. They’re easy to talk about, they resonate, and they stick. We always look for that magic moment when ideas flow effortlessly from a single concept.",
  },
  {
    subtitle: "The Director",
    title: "A Visionary Director",
    hoverTitle: "The Visionholder",
    image: assets.images.aboutProcessDirector,
    copy:
      "We don't direct anything by committee at THE LINE. We believe in the power of a visionary director. A singular voice who can take a concept and elevate it to the next level. That doesn't mean they're on their own, not by a long shot.",
  },
  {
    subtitle: "Team",
    title: "A Hand-picked Team",
    hoverTitle: "The right people",
    image: assets.images.aboutProcessTeam,
    copy:
      "We always hand-pick the crew specifically for each project. There’s no one-size-fits-all approach. Whoever and whatever the project requires, we’ll make sure it gets it. That’s the secret spice and why our projects are muy caliente.",
  },
];

const services = [
  {
    subtitle: "Commercial",
    type: "Branded",
    path: "THELINE/BRANDED.MP4",
    image: assets.images.aboutServiceCommercial,
    copy:
      "We absolutely, positively love collaborating with brands to promote their latest and greatest projects and products. In the commercial world, we get to explore so many different techniques, tailoring styles specifically to each brand’s audience.",
  },
  {
    subtitle: "The Hype Video",
    type: "Cinematics",
    path: "THELINE/CINEMATICS.MP4",
    image: assets.images.aboutServiceHype,
    copy:
      'We’ve got a thing for "the hype video" to be honest, it’s one of our favourite types of projects. We love bringing the hype! We’ve created cinematics for League of Legends, Uncapped Games, Blizzard, Marvel, and more.',
  },
  {
    subtitle: "Music",
    type: "Music Videos",
    path: "THELINE/MUSIC_VIDEOS.MP4",
    image: assets.images.aboutServiceMusic,
    copy:
      "Music videos are in our DNA. Our very first project was a music video for Porter Robinson, and we’ve been passionate about them ever since. We’re always excited to work with artists who want to bring their music to life.",
  },
  {
    subtitle: "Entertainment",
    type: "Entertainment",
    path: "THELINE/ENTERTAINMENT.MP4",
    image: assets.images.entertainmentCargo,
    copy:
      "Our Entertainment department is all about developing unique, ambitious projects for film, TV, gaming, and beyond. Creating original IP is at the heart of what we do and a big part of THE LINE's long-term vision.",
  },
];

const teamMembers = [
  ["Director & Art Director", "Bjorn-Erik Aschim"],
  ["Director & Managing Director", "James Duveen"],
  ["Director", "Wesley Louis"],
  ["Director & Executive Creative Director", "Tim McCourt"],
  ["Director", "Max Taylor"],
  ["Managing Director", "Laura Breaden"],
  ["Executive Producer", "Tan Baptista"],
  ["Finance Manager", "James Godden"],
  ["Head of Production", "Nick Miller"],
  ["Head of Development", "Lisa A. Smith"],
  ["Head of Operations", "Anna Degenaar"],
  ["Head of CG", "Pete Addington"],
  ["Head of Compositing", "Freddie Lewis-Wall"],
  ["Head of Art", "Juan Antonio Crespo"],
  ["Producer", "Kateřina Grecova"],
  ["Director", "JuanPe Arroyo"],
  ["Director & Storyboard Artist", "Louve Karnas"],
  ["Director & Lead Animator", "Venla Linna"],
  ["Pipeline Developer", "Ynput"],
  ["Chief Welcoming Officer", "Ru"],
];

const SectionTitle = ({ subtitle, children, className = "" }) => (
  <div className={`module-subtitle-title gutters${className ? ` ${className}` : ""}`}>
    <h2 className="section-title p7 ttu fw440">
      <span className="fw300">/&nbsp;</span>
      {subtitle}
    </h2>
    <h3 className="module-subtitle-title__content h1 slash-light">{children}</h3>
  </div>
);

const Image = ({ src, alt = "", className = "" }) => (
  <img className={className} src={src} alt={alt} loading="lazy" />
);

const AboutHero = () => (
  <section className="about-hero gutters">
    <h1 className="about-hero__title">Of all the stories we've told, this is our favourite.</h1>
    <div className="about-hero__fg">
      <div className="about-hero__fg-inner">
        <figure className="about-hero__fg-fig">
          <Image src={assets.images.aboutHeroForeground} />
          <span aria-hidden="true" className="acetate" />
        </figure>
        <div className="about-hero__fg-header ttu p6">
          <p>The Studio</p>
          <p className="about-hero__fg-meta">
            <span className="dot--12 dot--white dot--filled dot" />
            London, UK
          </p>
          <p>THE LINE &copy; MMXXVI</p>
        </div>
      </div>
    </div>
    <div className="about-hero__bg">
      <figure className="about-hero__bg-inner">
        <Image src={assets.images.aboutHeroBackground} />
      </figure>
    </div>
  </section>
);

const AboutIntro = () => (
  <section className="about-intro">
    <div className="about-intro__content">
      <div className="module-subtitle-copy gutters about-intro__header">
        <h2 className="section-title p7 ttu fw440">
          <span className="fw300">/&nbsp;</span>
          Behind The Line
        </h2>
        <div className="h3 fw470 module-subtitle-copy__content">
          <p>
            We started THE LINE back in 2013. We were just six animators and artists renting a studio space in east
            London, freelancing, and making short films. We did this because we wanted to... nah, sod that,{" "}
            <strong>needed</strong> to make the kind of animation we weren't seeing anywhere else. We learnt heaps, had
            so much fun, and laid the groundwork for what THE LINE is today: a fully functioning studio with a global
            reputation for making cool AF work for some of the biggest and coolest brands on the planet.
          </p>
        </div>
      </div>
      <div className="about-intro__wrapper gutters">
        <p className="about-intro__copy-alt p5">
          It was important that, as we grew, we didn’t lose sight of our own brand identity and what we believed set us
          apart, namely, developing our own projects. It gave THE LINE notoriety in a short space of time and helped us
          grow a loyal audience. We continued the tradition of backing ourselves and our ever-expanding team, showcasing
          new voices and rad projects rarely seen in our industry.
        </p>
      </div>
    </div>
    <div className="about-intro__carousel gutters">
      {introImages.map((image, index) => (
        <figure className="about-intro__carousel-fig" key={image}>
          <Image src={image} alt={`Studio image ${index + 1}`} />
        </figure>
      ))}
    </div>
  </section>
);

const AboutProcess = () => (
  <section className="about-process">
    <SectionTitle subtitle="Behind The Line">
      Our <br />
      Recipe
    </SectionTitle>
    <div className="module-process grid">
      {processItems.map((item, index) => (
        <article className="module-process__item" key={item.title}>
          <div className="module-process__item-fig-wrapper">
            <figure className="module-process__item-fig">
              <Image src={item.image} />
            </figure>
            <div aria-hidden="true" className="module-process__item-hover acetate" />
            <div className="module-process__item-hover">
              <div className="module-process__item-hover-title p7 fw440 ttu">
                {item.hoverTitle}
                <p className="module-process__item-hover-title-small">THE LINE &copy; MMXXVI</p>
              </div>
              <p className="h1">{index + 1}</p>
            </div>
          </div>
          <span className="module-process__item-id">{index + 1}</span>
          <div className="module-process__item-inner">
            <h4 className="section-title--pt section-title p7 ttu fw440">
              <span className="fw300">/&nbsp;</span>
              {item.subtitle}
            </h4>
            <h5 className="module-process__item-title ttu">{item.title}</h5>
            <p className="module-process__item-copy p6">{item.copy}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

const AboutReel = () => {
  const sectionRef = useRef(null);
  const figRef = useRef(null);
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const fullVideoRef = useRef(null);
  const contentRefs = useRef([]);
  const [isOpen, setIsOpen] = useState(false);
  const { showCursor, hideCursor } = useCursor();

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(contentRefs.current, {
        xPercent: -50,
        yPercent: -50,
        scale: 0.95,
        transformOrigin: "center",
      });

      gsap.set(overlayRef.current, {
        autoAlpha: 0,
        pointerEvents: "none",
      });

      gsap.fromTo(
        videoRef.current,
        { scale: 1.12 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        contentRefs.current,
        { autoAlpha: 0, scale: 0.82, rotate: 6 },
        {
          autoAlpha: 1,
          scale: 0.95,
          rotate: 0,
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.04,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: isOpen ? "power4.inOut" : "power4.out",
        },
      });

      if (isOpen) {
        fullVideoRef.current?.play();

        tl.to(figRef.current, {
          yPercent: -120,
          rotate: -4,
          duration: 1,
        })
          .to(
            contentRefs.current,
            {
              xPercent: -50,
              yPercent: window.innerWidth >= 1024 ? -200 : -250,
              scale: 1,
              rotate: 12,
              duration: 1.1,
            },
            0,
          )
          .to(
            overlayRef.current,
            {
              autoAlpha: 1,
              pointerEvents: "all",
              duration: 0.45,
            },
            0.42,
          );
      } else {
        fullVideoRef.current?.pause();

        tl.to(overlayRef.current, {
          autoAlpha: 0,
          pointerEvents: "none",
          duration: 0.3,
        })
          .to(figRef.current, { yPercent: 0, rotate: 0, duration: 0.9 }, 0.1)
          .to(
            contentRefs.current,
            {
              xPercent: -50,
              yPercent: -50,
              scale: 0.95,
              rotate: 0,
              duration: 0.9,
            },
            0.1,
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isOpen]);

  useEffect(() => {
    return () => hideCursor();
  }, [hideCursor]);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <section className="about-reel">
      <div className="module-subtitle-copy gutters">
        <h2 className="section-title p7 ttu fw440">
          <span className="fw300">/&nbsp;</span>
          The Brandmark
        </h2>
        <div className="h3 fw470 module-subtitle-copy__content">
          <p>
            THE LINE logo is a stamp of excellence. Our goal is to elevate everything it touches. Whether it be a
            hype-film, art-book, or game, If it says THE LINE on it, it's gotta bang!
          </p>
        </div>
      </div>
      <section
        ref={sectionRef}
        className={`player-alt about-reel__player gutters${isOpen ? " player-alt--open" : ""}`}
        aria-label="Showreel"
      >
        <figure ref={figRef} className="player-alt__fig">
          <video
            ref={videoRef}
            className="base-video base-video--fit"
            poster={assets.images.reel}
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={assets.videos.reelThumbnail} type="video/mp4" />
          </video>
        </figure>
        <button
          type="button"
          className="player-alt__btn"
          aria-label="Play showreel"
          onClick={() => setIsOpen(true)}
          onMouseEnter={() => showCursor({ label: "Play (1:26)", hasRotation: true })}
          onMouseLeave={hideCursor}
        />
        <div
          ref={(element) => {
            contentRefs.current[0] = element;
          }}
          className="player-alt__content-wrapper acetate"
          aria-hidden="true"
        />
        <div
          ref={(element) => {
            contentRefs.current[1] = element;
          }}
          className="player-alt__content-wrapper player-alt__content-wrapper--content p7 fw440 slash-light"
        >
          <div className="player-alt__meta player-alt__meta--left ttu">
            Showreel <em>/</em> 2025
          </div>
          <p className="player-alt__meta player-alt__meta--center ttu">
            <span className="player-alt__dot" aria-hidden="true" />
            1:26
          </p>
          <p className="player-alt__meta player-alt__meta--right ttu">THE LINE &copy; MMXXVI</p>
          <div className="player-alt__title h2">
            <span className="player-alt__title-mark" aria-hidden="true" />
            Reel
          </div>
        </div>
        <div ref={overlayRef} className="player-alt__video">
          <video
            ref={fullVideoRef}
            className="base-video base-video--fit"
            src={isOpen ? assets.videos.showreel : undefined}
            controls
            autoPlay
            preload="none"
            playsInline
            onEnded={handleClose}
          />
          <button type="button" className="player-alt__close p7 ttu fw440" onClick={handleClose}>
            Close
          </button>
        </div>
      </section>
    </section>
  );
};

const AboutServices = () => (
  <section className="about-services">
    <div className="about-services__header">
      <SectionTitle subtitle="The Mark of Quality">The Brandmark</SectionTitle>
      <figure className="about-services__fig">
        <Image src={assets.images.aboutServicesForeground} />
      </figure>
    </div>
    <div className="about-services__grid grid">
      {services.map((item, index) => (
        <article className="about-service" key={item.type}>
          <figure className="about-service__fig">
            <Image src={item.image} />
          </figure>
          <div className="about-service__nav p7 ttu fw440">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{item.type}</span>
            <span>{item.path}</span>
          </div>
          <h3 className="about-service__title h3 ttu fw440">{item.subtitle}</h3>
          <p className="about-service__copy p5">{item.copy}</p>
          <Link className="about-service__link p5" to={item.type === "Entertainment" ? "/entertainment" : "/work"}>
            The Work [ 85 ]
          </Link>
        </article>
      ))}
    </div>
  </section>
);

const AboutTeam = () => (
  <section className="about-team">
    <figure className="about-team__fig-big gutters">
      <Image src={assets.images.aboutTeamBig} />
    </figure>
    <div className="about-team__title-wrapper">
      <SectionTitle subtitle="Great people / great time / great work">The Squad</SectionTitle>
      <figure className="about-team__fig">
        <Image src={assets.images.aboutTeamSmall} />
      </figure>
    </div>
    <div className="about-team__copy p3 fw470 slash-light gutters">
      {teamMembers.map(([role, name]) => (
        <span className="about-team__member" key={`${role}-${name}`}>
          <strong>
            <span className="about-team__dot-word">●</span>{" "}
            <span className="about-team__word">{role}</span>
          </strong>{" "}
          <em className="about-team__word">/</em> <span className="about-team__word">{name}</span>
        </span>
      ))}
    </div>
  </section>
);

const AboutOpportunities = () => (
  <section className="about-oppo">
    <figure className="about-oppo__fig">
      <Image src={assets.images.aboutOpportunities} />
    </figure>
    <span aria-hidden="true" className="acetate about-oppo__wrapper" />
    <div className="about-oppo__wrapper about-oppo__wrapper--content">
      <div className="about-oppo__header p7 fw440 ttu">
        <p>Opportunities</p>
        <p className="about-oppo__meta about-oppo__meta--center">
          <span className="about-oppo__dot" />
          Work at The Line
        </p>
        <p className="about-oppo__meta about-oppo__meta--right">THE LINE &copy; MMXXVI</p>
      </div>
      <p className="about-oppo__copy p5">
        If you're vibing with what we’re saying, and you’re thinking to yourself, “man, I'd love to work there!” then get
        in touch and apply!
      </p>
      <div className="about-oppo__cta">
        <Link className="about-oppo__button p4 ttu" to="/contact">
          Join THE LINE
        </Link>
      </div>
    </div>
  </section>
);

const AboutSections = () => {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      gsap
        .timeline({ delay: 0.25 })
        .fromTo(
          ".about-hero__title",
          { autoAlpha: 0, yPercent: 40, rotate: 3 },
          { autoAlpha: 1, yPercent: 0, rotate: 0, duration: 1, ease: "power4.out" },
          0,
        )
        .fromTo(
          ".about-hero__fg",
          { xPercent: isDesktop ? -50 : -50, yPercent: 100, rotate: -8.22 },
          {
            xPercent: 0,
            yPercent: 0,
            rotate: -3.22,
            duration: 1,
            ease: "power4.out",
            clearProps: "transform",
          },
          0.18,
        )
        .fromTo(
          ".about-hero__bg",
          { xPercent: -50, yPercent: 100, rotate: 25 },
          {
            xPercent: 0,
            yPercent: 0,
            rotate: 4.11,
            duration: 1,
            ease: "power4.out",
            clearProps: "transform",
          },
          0.08,
        )
        .fromTo(
          ".about-hero__fg-header p",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.06 },
          0.55,
        );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".about-hero-scroller",
            start: "top top",
            end: "bottom top-=100%",
            scrub: 0.5,
          },
        })
        .to(".about-hero__fg-inner", { yPercent: -60, xPercent: -2, rotate: -8, ease: "none" }, 0)
        .to(".about-hero__bg-inner", { yPercent: -50, rotate: 8, ease: "none" }, 0);

      ScrollTrigger.create({
        trigger: ".about-intro",
        start: "top top",
        onEnter: () => document.querySelector(".about-hero")?.classList.add("about-hero--hidden"),
        onLeaveBack: () => document.querySelector(".about-hero")?.classList.remove("about-hero--hidden"),
      });

      gsap.set(".about-intro__content", { clearProps: "transform" });

      gsap.fromTo(
        ".about-intro .section-title, .about-intro .module-subtitle-copy__content, .about-intro__copy-alt",
        { autoAlpha: 0, y: 54 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".about-intro",
            start: "top 70%",
          },
        },
      );

      gsap.utils.toArray(".about-intro__carousel-fig").forEach((figure, index) => {
        const image = figure.querySelector("img");

        gsap.fromTo(
          figure,
          { autoAlpha: 0, clipPath: "inset(14% 0% 14% 0%)", y: 72 },
          {
            autoAlpha: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            duration: 1,
            ease: "power4.out",
            delay: (index % 3) * 0.04,
            scrollTrigger: {
              trigger: figure,
              start: "top 86%",
            },
          },
        );

        gsap.fromTo(
          image,
          { scale: 1.16 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: figure,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      const revealBlock = (section, trigger = section) => {
        gsap.fromTo(
          section.querySelectorAll(".section-title, .module-subtitle-title__content, .module-subtitle-copy__content"),
          { autoAlpha: 0, yPercent: 70, rotate: 3 },
          {
            autoAlpha: 1,
            yPercent: 0,
            rotate: 0,
            duration: 0.9,
            ease: "power4.out",
            stagger: 0.055,
            scrollTrigger: {
              trigger,
              start: "top 78%",
            },
          },
        );
      };

      gsap.utils.toArray(".about-process, .about-reel, .about-services, .about-team").forEach((section) => {
        revealBlock(section);
      });

      gsap.utils.toArray(".module-process__item").forEach((item) => {
        const image = item.querySelector(".module-process__item-fig img");
        const copy = item.querySelectorAll(".module-process__item-id, .module-process__item-inner");

        gsap.fromTo(
          item,
          { autoAlpha: 0, y: 88, rotate: 2 },
          {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            duration: 0.95,
            ease: "power4.out",
            scrollTrigger: {
              trigger: item,
              start: "top 84%",
            },
          },
        );

        gsap.fromTo(
          image,
          { scale: 1.18 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          copy,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.05,
            scrollTrigger: {
              trigger: item,
              start: "top 76%",
            },
          },
        );
      });

      gsap.fromTo(
        ".about-reel__player",
        { autoAlpha: 0, clipPath: "inset(12% 0% 12% 0%)", y: 80 },
        {
          autoAlpha: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".about-reel__player",
            start: "top 82%",
          },
        },
      );

      gsap.fromTo(
        ".about-reel__player video",
        { scale: 1.12 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-reel__player",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".about-services__fig",
        { autoAlpha: 0, yPercent: 35, rotate: 8 },
        {
          autoAlpha: 1,
          yPercent: 0,
          rotate: 0,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".about-services__header",
            start: "top 70%",
          },
        },
      );

      gsap.utils.toArray(".about-service").forEach((card) => {
        const image = card.querySelector(".about-service__fig img");

        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 72 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
            },
          },
        );

        gsap.fromTo(
          image,
          { scale: 1.16 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      gsap.fromTo(
        ".about-team__fig-big, .about-team__fig",
        { autoAlpha: 0, clipPath: "inset(10% 0% 10% 0%)", y: 72 },
        {
          autoAlpha: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".about-team",
            start: "top 72%",
          },
        },
      );

      const teamDots = gsap.utils.toArray(".about-team__dot-word");
      const teamWords = gsap.utils.toArray(".about-team__word");

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".about-team__copy",
            start: "top 76%",
          },
        })
        .set(teamDots, { opacity: 1, stagger: { each: 0.04 } }, 0)
        .set(teamDots, { opacity: 0, stagger: { each: 0.04 } }, 0.1)
        .set(teamDots, { opacity: 1, stagger: { each: 0.04 } }, 0.26)
        .set(teamWords, { opacity: 1, stagger: { each: 0.006 } }, 0.35)
        .set(teamWords, { opacity: 0, stagger: { each: 0.006 } }, 0.38)
        .set(teamWords, { opacity: 1, stagger: { each: 0.006 } }, 0.48);

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".about-oppo",
            start: "top 78%",
          },
        })
        .fromTo(".about-oppo__fig", { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power4.out" }, 0)
        .fromTo(
          ".about-oppo__wrapper",
          { yPercent: 85, xPercent: 8, rotate: 5 },
          { yPercent: 0, xPercent: 0, rotate: 0, duration: 1, ease: "power4.out", stagger: 0.04 },
          0.18,
        )
        .fromTo(
          ".about-oppo__header p, .about-oppo__copy, .about-oppo__cta",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.75, ease: "power3.out", stagger: 0.06 },
          0.55,
        );

      gsap.fromTo(
        ".about-oppo__fig img",
        { scale: 1.12 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-oppo",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      window.setTimeout(() => ScrollTrigger.refresh(), 0);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="about page-bg">
      <AboutHero />
      <span aria-hidden="true" className="about-hero-scroller" />
      <AboutIntro />
      <AboutProcess />
      <AboutReel />
      <AboutServices />
      <AboutTeam />
      <AboutOpportunities />
    </div>
  );
};

export default AboutSections;
