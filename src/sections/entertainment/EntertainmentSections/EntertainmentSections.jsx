import { useEffect, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCursor } from "../../../components/CustomCursor/CustomCursor";
import assets from "../../../utils";
import "./EntertainmentSections.scss";

const heroLabels = ["Video Games", "TV Series", "Films", "Interactive Experiences"];

const contactItems = [
  {
    label: "HEAD OF DEVELOPMENT / IP",
    name: "Lisa A. Smith",
    href: "mailto:entertainment@thelinestudio.com",
    email: "entertainment@thelinestudio.com",
  },
  {
    label: "Games",
    name: "James Duveen",
    href: "mailto:james@thelinestudio.com",
    email: "james@thelinestudio.com",
  },
];

const upcomingItems = [
  {
    title: "Amaro & Walden",
    excerpt:
      "An adult comedy series following Amaro and Walden as they chase the highs and lows of the modded car scene, proving you don't need to be big to have it large...",
    status: "Series in development",
    image: assets.images.entertainmentAmaroWalden,
    id: "01 / XX",
  },
  {
    title: "The Mighty Grand Piton",
    excerpt:
      "A family sci-fi adventure featuring Connie, a young British/Caribbean girl who uncovers a giant mech with mysterious powers under the mountains of St Lucia.",
    status: "Feature film in development",
    image: assets.images.entertainmentGrandPiton,
    id: "02 / XX",
  },
  {
    title: "FRSH WRLD",
    excerpt:
      "FRSH WRLD is a respite amongst the chaos and concern of every day life. Taking place in a semi-fantasy world around a group of young tastemakers.",
    status: "Webseries in development",
    image: assets.images.entertainmentFrshWrld,
    id: "03 / XX",
  },
  {
    title: "Cargo",
    excerpt:
      "A car chase adventure game where you must outrun and outsmart a collective of gangsters and assassins to save the people of Maranello.",
    status: "Game in development",
    image: assets.images.entertainmentCargo,
    id: "04 / XX",
  },
  {
    title: "Deaths of Peck",
    excerpt: "The only way to win is to die!",
    status: "In development",
    image: assets.images.entertainmentDeathsPeck,
    id: "05 / XX",
  },
  {
    title: "Roomies",
    excerpt:
      'We follow Rusty, the caretaker of "The Block" and a curious young hound who, with the guidance of Mac his mechanical mentor, helps the residents - the "Roomies" - with their problems. Each episode Rusty leads with playful curiosity, finding new ways to help his friends and quite possibly learn something new himself. In co-development with No Ghost.',
    status: "Pre-school series in development",
    image: assets.images.entertainmentRoomies,
    id: "06 / XX",
  },
  {
    title: "Buzz Chickson & The Hype Heads",
    excerpt:
      "We follow Buzz Chickson as he uncovers, or so he thinks, a sinister plot brewing beneath LDN's fashion and street-wear culture. But is it all in his head?",
    status: "Web-series in production",
    image: assets.images.entertainmentBuzz,
    id: "07 / XX",
  },
];

const completedItems = [
  {
    title: "Amaro & Walden / Joyride",
    excerpt:
      "Amaro & Walden are two rowdy boy racer, hipster hybrids with that lads on tour attitude. Follow them burning around London town acting like they're top dons in a music video.",
    status: "Episode completed",
    image: assets.images.entertainmentAmaroWaldenJoyride,
    id: "01 / 15",
    href: "/work/amaroandwalden",
  },
  {
    title: "The Mighty Grand Piton",
    excerpt:
      "A family sci-fi adventure featuring Connie, a young British/Caribbean girl who uncovers a giant mech with mysterious powers under the mountains of St Lucia.",
    status: "Short film completed",
    image: assets.images.entertainmentGrandPiton,
    id: "02 / 19",
    href: "/work/the-mighty-grand-piton",
  },
  {
    title: "Heavenly Vessel",
    excerpt:
      "The uneasy stasis of a space-dwelling Monarchy is shaken by the arrival of a hypnotic, luminous dwarf planet. Caught between the authoritarian Duke and the impulsive Prince, all will come to light.",
    status: "Short film completed",
    image: assets.images.entertainmentHeavenlyVessel,
    id: "03 / 23",
    href: "/work/heavenly-vessel",
  },
  {
    title: "Red Carpet Rampage",
    excerpt: "A web game where you're playing Leonardo DiCaprio running down the red carpet, trying to get an Oscar.",
    status: "Game completed",
    image: assets.images.entertainmentRedCarpet,
    id: "04 / 16",
    href: "/work/red-carpet-rampage",
  },
  {
    title: "Super Turbo Atomic Ninja Rabbit",
    excerpt:
      "Super Turbo Atomic Ninja Rabbit is an intro sequence for the greatest TV series that never was. Created and Directed by Wesley Louis.",
    image: assets.images.entertainmentNinjaRabbit,
    id: "05 / 15",
    href: "/work/super-turbo-atomic-ninja-rabbit",
  },
];

const ArrowDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 79 91" aria-hidden="true">
    <path d="m7.233 44.216 32.196 32.52 32.196-32.662L79 51.205 39.43 91 0 51.348zM44.961 0v82.014H33.898V0z" />
  </svg>
);

const StudioStamp = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 37 25" className="originals-hero__stamp" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M34.76 16.212c.803-1.281 1.152-2.533 1.152-3.712s-.35-2.431-1.151-3.712c-.808-1.29-2.028-2.527-3.619-3.602-3.18-2.148-7.648-3.52-12.642-3.52S9.037 3.039 5.858 5.187C4.266 6.261 3.047 7.498 2.239 8.788c-.802 1.281-1.15 2.533-1.15 3.712s.348 2.431 1.15 3.712c.808 1.29 2.027 2.527 3.619 3.602 3.18 2.148 7.648 3.52 12.642 3.52s9.463-1.372 12.642-3.52c1.591-1.075 2.811-2.312 3.619-3.602ZM18.5 25C28.717 25 37 19.404 37 12.5S28.717 0 18.5 0 0 5.596 0 12.5 8.283 25 18.5 25"
      clipRule="evenodd"
    />
    <path d="M27.137 20.355q-.81 0-1.476-.54-.652-.54-1.045-1.52-.39-.98-.43-2.26h1.475q.078 1.1.483 1.74.405.62 1.058.62h.64a1.1 1.1 0 0 0 .64-.22q.327-.24.535-.7.21-.46.21-1.12 0-.68-.275-1.1a1.94 1.94 0 0 0-.653-.68 10 10 0 0 0-1.07-.56 9.6 9.6 0 0 1-1.502-.76q-.575-.4-.993-1.2-.405-.8-.405-2.16 0-1.14.366-2.02.378-.88.992-1.36.615-.48 1.345-.48h.666q.745 0 1.345.44.614.44.993 1.32.392.88.47 2.14h-1.463q-.105-.96-.457-1.44-.338-.5-.914-.5h-.627a.98.98 0 0 0-.6.22 1.55 1.55 0 0 0-.444.62q-.17.38-.17.92 0 .66.248 1.08.261.4.627.64.379.22 1.07.5.928.381 1.515.78.588.38 1.006 1.22t.418 2.28q0 1.24-.392 2.18-.378.92-1.044 1.42a2.4 2.4 0 0 1-1.476.5zm-4.589-14.16h1.332l-4.114 14.02h-1.319l4.1-14.02Zm-9.829 0h1.475v12.04h4.1v1.96H12.72v-14Zm-4.974 1.96H5.133v-1.96h6.699v1.96H9.22v12.04H7.745z" />
  </svg>
);

const SectionTitle = ({ subtitle, title, count }) => (
  <div className="originals-list__title">
    <div className="module-subtitle-title gutters">
      <h2 className="section-title p7 ttu fw440">
        <span className="fw300">/&nbsp;</span>
        {subtitle}
      </h2>
      <h3 className="module-subtitle-title__content h1 slash-light">{title}</h3>
    </div>
    <small className="originals-list__count h1">{count}</small>
  </div>
);

const MetaInfo = ({ id }) => (
  <div className="meta-info originals-list-item__meta" aria-label={`Originals ${id}`}>
    <span className="meta-info__originals ttu">Original</span>
    <span className="meta-info__id">{id}</span>
  </div>
);

const EntertainmentItem = ({ item, linked, onCursorEnter, onCursorLeave }) => {
  const content = (
    <>
      <figure
        className="originals-list-item__fig bg-loading"
        onMouseEnter={linked ? onCursorEnter : undefined}
        onMouseLeave={linked ? onCursorLeave : undefined}
      >
        <img src={item.image} alt="" loading="lazy" />
      </figure>
      <div className="originals-list-item__wrapper">
        <div className="originals-list-item__title-wrapper">
          <h4 className="originals-list-item__title h3 ttu fw440">{item.title}</h4>
          <div className="originals-list-item__excerpt p6">{item.excerpt}</div>
        </div>
        <ul className="originals-list-item__info">
          {item.status ? (
            <li>
              <p className="p7 ttu fw440 originals-list-item__info-title">Status</p>
              <p>{item.status}</p>
            </li>
          ) : null}
        </ul>
        <MetaInfo id={item.id} />
      </div>
    </>
  );

  if (linked) {
    return (
      <Link className="originals-list-item gutters" to={item.href}>
        {content}
      </Link>
    );
  }

  return <article className="originals-list-item gutters">{content}</article>;
};

const OriginalsList = ({ subtitle, title, items, gray = false, linked = false, onCursorEnter, onCursorLeave }) => (
  <section className={`originals-list${gray ? " originals-list--gray-bg" : ""}`}>
    <SectionTitle subtitle={subtitle} title={title} count={items.length} />
    <div className="originals-list__wrapper">
      {items.map((item) => (
        <EntertainmentItem
          item={item}
          key={item.id}
          linked={linked}
          onCursorEnter={onCursorEnter}
          onCursorLeave={onCursorLeave}
        />
      ))}
    </div>
  </section>
);

const EntertainmentSections = () => {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const acetateRef = useRef(null);
  const heroContentRef = useRef(null);
  const heroFigRef = useRef(null);
  const { showCursor, hideCursor } = useCursor();

  const handleScroll = () => {
    document.querySelector(".originals-intro")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    return () => hideCursor();
  }, [hideCursor]);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const heroPanels = [acetateRef.current, heroContentRef.current].filter(Boolean);

      const introTl = gsap.timeline({
        delay: 0.35,
        onComplete: () => {
          const heroTl = gsap.timeline({
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });

          heroTl.to(
            heroPanels,
            {
              yPercent: -80,
              xPercent: -15,
              rotate: -8,
              transformOrigin: "top left",
              ease: "none",
            },
            0,
          );

          heroTl.to(
            heroFigRef.current,
            {
              yPercent: window.matchMedia("(min-width: 1024px)").matches ? -10 : -20,
              xPercent: window.matchMedia("(min-width: 1024px)").matches ? 5 : 0,
              rotate: window.matchMedia("(min-width: 1024px)").matches ? 2 : -15,
              transformOrigin: window.matchMedia("(min-width: 1024px)").matches ? "top right" : "top left",
              ease: "none",
            },
            0,
          );
        },
      });

      introTl.fromTo(
        heroPanels,
        { yPercent: 120, xPercent: -10, rotate: 6 },
        { yPercent: 0, xPercent: 0, rotate: 0, duration: 1, clearProps: "all", ease: "expo.out" },
        0,
      );

      introTl.fromTo(
        ".originals-hero__header p, .originals-hero__title, .originals-hero__btn, .originals-hero__stamp",
        { autoAlpha: 0, y: 32 },
        { autoAlpha: 1, y: 0, duration: 0.85, ease: "power4.out", stagger: 0.045 },
        0.25,
      );

      gsap.fromTo(
        ".originals-intro .section-title, .originals-intro .module-subtitle-copy__content, .originals-intro__copy, .originals-intro__list > div",
        { autoAlpha: 0, y: 54 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".originals-intro",
            start: "top 70%",
          },
        },
      );

      gsap.utils.toArray(".originals-list").forEach((section) => {
        const titleBits = section.querySelectorAll(
          ".section-title, .module-subtitle-title__content, .originals-list__count",
        );
        const items = gsap.utils.toArray(".originals-list-item", section);

        gsap.fromTo(
          titleBits,
          { autoAlpha: 0, yPercent: 85, rotate: 4 },
          {
            autoAlpha: 1,
            yPercent: 0,
            rotate: 0,
            duration: 0.95,
            ease: "power4.out",
            stagger: 0.06,
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
            },
          },
        );

        items.forEach((item) => {
          const media = item.querySelector(".originals-list-item__fig");
          const image = item.querySelector(".originals-list-item__fig img");
          const details = item.querySelectorAll(
            ".originals-list-item__title, .originals-list-item__excerpt, .originals-list-item__info, .originals-list-item__meta",
          );

          gsap.fromTo(
            media,
            { clipPath: "inset(18% 0% 18% 0%)", y: 88 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              duration: 1.05,
              ease: "power4.out",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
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
            details,
            { autoAlpha: 0, y: 34 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              ease: "power3.out",
              stagger: 0.04,
              scrollTrigger: {
                trigger: item,
                start: "top 74%",
              },
            },
          );
        });
      });

      window.setTimeout(() => ScrollTrigger.refresh(), 0);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const showCaseStudyCursor = () => {
    showCursor({ label: "View case study", hasRotation: true });
  };

  return (
    <div ref={rootRef} className="originals">
      <section ref={heroRef} className="originals-hero gutters">
        <span ref={acetateRef} aria-hidden="true" className="acetate originals-hero__wrapper" />
        <div ref={heroContentRef} className="originals-hero__wrapper originals-hero__wrapper--content">
          <div className="originals-hero__header ttu p6">
            {heroLabels.map((label) => (
              <p key={label}>{label}</p>
            ))}
            <p>THE LINE &copy; MMXXVI</p>
          </div>
          <h1 className="originals-hero__title slash-light">
            THE LINE <br />
            <em>/ </em>Entertainment
          </h1>
          <button aria-label="Scroll to content" className="originals-hero__btn" type="button" onClick={handleScroll}>
            <ArrowDown />
          </button>
          <StudioStamp />
        </div>
        <figure ref={heroFigRef} className="originals-hero__fig">
          <img src={assets.images.entertainmentHero} alt="" />
        </figure>
      </section>

      <section className="originals-intro">
        <div className="module-subtitle-copy gutters">
          <h2 className="section-title p7 ttu fw440">
            <span className="fw300">/&nbsp;</span>
            THE LINE Entertainment
          </h2>
          <div className="structured-text h3 fw470 module-subtitle-copy__content">
            <p>
              Built on our heritage of creating original short films, we're extremely proud to now have a top-notch,
              dedicated team focused on developing and producing our own IPs. These range from long-form content like
              features and series to games and comics - while still funding shorts, where it all started.
            </p>
          </div>
        </div>
        <div className="originals-intro__wrapper grid">
          <div className="structured-text originals-intro__copy p5">
            <p>For enquires about THE LINE Entertainment please contact:</p>
            <p>*we're unfortunately unable to accept unsolicited submissions for IP development</p>
          </div>
          <div className="list originals-intro__list">
            {contactItems.map((item) => (
              <div key={item.email}>
                <p className="list__item-subtitle p7 ttu fw440">{item.label}</p>
                <div className="list__item-copy p5">
                  <p>
                    {item.name}
                    <br />
                    <a href={item.href}>{item.email}</a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OriginalsList subtitle="Development Slate" title="Upcoming" items={upcomingItems} gray />
      <OriginalsList
        subtitle="What We Got"
        title="Completed"
        items={completedItems}
        linked
        onCursorEnter={showCaseStudyCursor}
        onCursorLeave={hideCursor}
      />
    </div>
  );
};

export default EntertainmentSections;
