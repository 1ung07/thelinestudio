import { useEffect, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCursor } from "../../../components/CustomCursor/CustomCursor";
import assets from "../../../utils";
import "./BlogSections.scss";

const featuredArticle = {
  slug: "cartoon-brew-x-the-line",
  title: "Max Taylor & Tim McCourt Go Old School for 'The Mountain'",
  excerpt: "Fake Xerox And Real Piano Wire: How Gorillaz Went Old School For 'The Mountain'",
  image: assets.images.gorillazMountainHero,
};

const articles = [
  {
    ...featuredArticle,
    date: "2026-03-03",
    tag: "Studio News",
  },
  {
    slug: "im-a-celeb-south-africa",
    title: "THE LINE Brings The Jungle to Life in Animated Promo for I'm a Celebrity... South Africa!",
    excerpt:
      "We partnered with ITV Creative to create an animated centerpiece for the highly anticipated I'm a Celebrity... South Africa! All Stars promo, set against the dramatic backdrop of South Africa.",
    date: "2026-03-13",
    tag: "Studio News",
    image: assets.images.itvFilmStill,
  },
  {
    slug: "awn-x-the-line",
    title: "Gorillaz's 'The Mountain, The Moon Cave and The Sad God': 'Apocalypse Now' Meets 60s Animation",
    excerpt:
      "Tim McCourt and Max Taylor speak to the references 'The Mountain, The Moon Cave and The Sad God pays homage to' for Animation World Network.",
    date: "2026-02-27",
    tag: "Studio News",
    image: assets.images.blogAwnMountain,
  },
  {
    slug: "lbb-x-the-line",
    title: "Inside Gorillaz's New Esoteric Animated Film",
    excerpt:
      "Co-directors Max Taylor and Tim McCourt from The Line talk to Laura Swinton Gupta about their deep dive into mid century animation techniques that took Noodle, 2-D and the gang on a transcendent trip to India for new Gorillaz album 'The Mountain'.",
    date: "2026-02-27",
    tag: "Studio News",
    image: assets.images.gorillazMountain,
  },
  {
    slug: "editions-drop-002",
    title: "THE LINE Editions / Drop #002",
    excerpt: "The second drop from our limited edition store.",
    date: "2025-12-01",
    tag: "Studio News",
    image: assets.images.blogEditionsDrop002,
  },
  {
    slug: "10-year-documentary-super-turbo-atomic-ninja-rabbit",
    title: "10 Year Anniversary Documentary: Super Turbo Atomic Ninja Rabbit",
    excerpt:
      "2025 marks the 10 year anniversary of the greatest TV show that never was, Super Turbo Atomic Ninja Rabbit. To commemorate the film, the project and everything it's brought us since, we wanted to tell you our story!",
    date: "2025-11-21",
    tag: "Entertainment",
    image: assets.images.entertainmentNinjaRabbit,
  },
  {
    slug: "the-line-launches-zigma",
    title: "THE LINE launches new hype trailer, Zigma",
    excerpt:
      "Working alongside Guildfi, THE LINE releases a hype trailer following a young group of warriors who protect a floating city orbiting a pillar of volatile energy.",
    date: "2025-10-31",
    tag: "Studio News",
    image: assets.images.blogZigmaLaunch,
  },
  {
    slug: "10-years-of-amaro-walden-s-joyride",
    title: "10 years of Amaro & Walden's Joyride!",
    excerpt:
      "It's been 10 years since we released the 2 minute cultural sensation - Amaro & Walden's Joyride and we're feeling nostalgic!",
    date: "2025-10-03",
    tag: "Entertainment",
    image: assets.images.entertainmentAmaroWalden,
  },
  {
    slug: "animating-myth-by-cartoon-brew",
    title: "'Animating Myth' by Cartoon Brew",
    excerpt: "We took Cartoon Brew behind the scenes of our launch trailer for Hades II!",
    date: "2025-09-26",
    tag: "Studio News",
    image: assets.images.blogCartoonBrewHades,
  },
  {
    slug: "hades-ii-comes-to-life-in-cinematic-animated-trailer",
    title: "Hades II comes to Life in Cinematic Animated Trailer",
    excerpt:
      "THE LINE reveals its first-ever collaboration with Supergiant Games, a striking animated trailer that ushers players into the darkly enchanting world of Hades II.",
    date: "2025-09-12",
    tag: "Studio News",
    image: assets.images.blogHadesTrailer,
  },
  {
    slug: "the-line-unveils-prototype-trailer-for-original-rogue-like-adventure-game-cargo",
    title: "THE LINE Unveils Prototype Trailer for Original Rogue-like Adventure Game, Cargo",
    excerpt:
      "THE LINE has revealed the trailer and prototype for Cargo, an original rogue-like adventure game set in the sweeping landscapes of mid-century Europe.",
    date: "2025-08-22",
    tag: "Entertainment",
    image: assets.images.blogCargoPrototype,
  },
  {
    slug: "the-amazing-world-of-antoine-perez",
    title: "The Amazing World of Antoine Perez",
    excerpt:
      "From cult cartoon show The Amazing World of Gumball to experimental game concepts and anime trailers inspired by Japanese woodcuts, Antoine Perez, director and art director at The Line, is a master at marrying the technical and artistic.",
    date: "2025-07-18",
    tag: "Studio News",
    image: assets.images.blogAntoinePerez,
  },
  {
    slug: "the-line-partners-with-riot-games-to-bring-spirit-blossom-festival-to-life",
    title: "THE LINE partners with Riot Games on League of Legends Music Video",
    excerpt:
      "We are proud to unveil our latest collaboration with Riot Games: a breathtaking three-minute music video to celebrate the release of a brand-new set of Spirit Blossom skins in League of Legends.",
    date: "2025-04-14",
    tag: "Studio News",
    image: assets.images.blogSpiritBlossomTrailer,
  },
  {
    slug: "editions-drop-001",
    title: "Introducing / THE LINE Editions",
    excerpt: "Our limited edition store! Something we've been working on for a longggg time.",
    date: "2025-04-07",
    tag: "Studio News",
    image: assets.images.blogEditionsDrop001,
  },
  {
    slug: "the-line-and-4creative-reunite-for-tempting-fortune-season-2-campaign",
    title: "THE LINE and 4Creative Reunite for Tempting Fortune: Season 2",
    excerpt:
      "We teamed up once again with 4Creative to create a bold and playful animated campaign for Tempting Fortune: Season 2.",
    date: "2025-03-03",
    tag: "Studio News",
    image: assets.images.blogTemptingFortune,
  },
  {
    slug: "new-hires-2025",
    title: "THE LINE kicks off 2025 with new Executive Producer and Head of Animation",
    excerpt:
      "Starting the new year strong with two hires: Commercials Executive Producer, Tan Jones, and Head of Animation, Kwok Fung Lam.",
    date: "2025-02-03",
    tag: "Studio News",
    image: assets.images.blogNewHires,
  },
  {
    slug: "the-line-releases-new-anime-inspired-cinematic-promoting-warframe-1999-update",
    title: "New Anime-inspired cinematic Warframe: 1999",
    excerpt:
      "Taking inspiration from The Matrix and Ghost in the Shell, this semi-monochromatic spectacle weaves intense, theatrical visuals with a brooding soundtrack.",
    date: "2024-12-05",
    tag: "Studio News",
    image: assets.images.blogWarframe1999,
  },
  {
    slug: "the-vault",
    title: "THE VAULT",
    excerpt: "THE VAULT is our master collection of every single digital product we've ever made and will ever make!",
    date: "2024-11-29",
    tag: "Studio News",
    image: assets.images.blogVault,
  },
  {
    slug: "new-brand-identity",
    title: "THE LINE Launches New Brand Identity",
    excerpt:
      "THE LINE Animation is getting a little glow-up. We've been grafting hard behind the scenes to give the brand a fresh coat of paint, and it's now ready for the world to see.",
    date: "2024-10-07",
    tag: "Studio News",
    image: assets.images.blogNewBrandIdentity,
  },
  {
    slug: "warframe-short",
    title: "THE LINE Produces Warframe: 1999 Short",
    excerpt: "The film will be directed by Venla Linna, known for her directorial debut film 'Heavenly Vessel'",
    date: "2024-07-27",
    tag: "Studio News",
    image: assets.images.blogWarframeShort,
  },
];

const ArrowIcon = ({ className = "arrow-link__svg" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 19" className={className} aria-hidden="true">
    <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
  </svg>
);

const DownArrowIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 79 91" className={className} aria-hidden="true">
    <path d="m7.233 44.216 32.196 32.52 32.196-32.662L79 51.205 39.43 91 0 51.348zM44.961 0v82.014H33.898V0z" />
  </svg>
);

const formatDate = (date) => {
  const [year, month, day] = date.split("-");
  return { day, month, year };
};

const NewsDate = ({ date }) => {
  const parts = formatDate(date);

  return (
    <time className="p7 ttu fw440 slash-light" dateTime={date}>
      <i>/</i> {parts.day}
      <i>/</i>
      {parts.month}
      <i>/</i>
      {parts.year}
    </time>
  );
};

const NewsItem = ({ item, onCursorEnter, onCursorLeave }) => {
  return (
    <li className="news-item">
      <Link to={`/blog/${item.slug}`} className="news-item__link">
        <figure
          className="news-item__fig bg-loading"
          onMouseEnter={onCursorEnter}
          onMouseLeave={onCursorLeave}
        >
          <img src={item.image} alt="" className="base-image base-image--fit" loading="lazy" />
        </figure>
        <span>
          <span className="news-item__subtitle">
            <p className="p7 ttu fw440">
              <span className="fw300">/ </span>
              {item.tag}&nbsp;
            </p>
            <NewsDate date={item.date} />
          </span>
          <h3 className="news-item__title h5 ttu slash-light">{item.title}</h3>
          <p className="news-item__excerpt p6">{item.excerpt}</p>
        </span>
      </Link>
    </li>
  );
};

const BlogSections = () => {
  const rootRef = useRef(null);
  const featuredLinkRef = useRef(null);
  const { showCursor, hideCursor } = useCursor();

  useEffect(() => {
    return () => hideCursor();
  }, [hideCursor]);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const featuredLink = featuredLinkRef.current;
      const featuredImage = featuredLink?.querySelector(".blog-featured-article__fig img");

      const introTl = gsap.timeline({
        delay: 0.45,
        onComplete: () => {
          gsap.to(featuredLink, {
            yPercent: 60,
            xPercent: 10,
            rotate: 8,
            ease: "none",
            scrollTrigger: {
              trigger: ".blog-featured-article",
              start: "top top+=1",
              end: "bottom top",
              scrub: true,
            },
          });
        },
      });

      introTl.fromTo(
        featuredLink,
        { yPercent: 110, xPercent: -20, rotate: 15 },
        { yPercent: 0, xPercent: 0, rotate: 0, clearProps: "all", duration: 1, ease: "expo.out" },
      );

      gsap.fromTo(
        featuredImage,
        { scale: 1.12 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".blog-featured-article",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".blog-featured-article__title, .blog-featured-article__subtitle, .blog-featured-article__excerpt, .blog-featured-article__cta",
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.06,
          delay: 0.75,
        },
      );

      gsap.fromTo(
        ".blog-feed__hero .section-title, .blog-feed__hero .module-subtitle-title__content, .blog-feed__scroll-btn",
        { autoAlpha: 0, yPercent: 70, rotate: 3 },
        {
          autoAlpha: 1,
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.055,
          scrollTrigger: {
            trigger: ".blog-feed",
            start: "top 72%",
          },
        },
      );

      gsap.utils.toArray(".news-item").forEach((item, index) => {
        const figure = item.querySelector(".news-item__fig");
        const image = item.querySelector(".news-item__fig img");
        const details = item.querySelectorAll(".news-item__subtitle, .news-item__title, .news-item__excerpt");

        gsap.fromTo(
          item,
          { autoAlpha: 0, y: 84, rotate: index % 2 ? -2 : 2 },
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
          figure,
          { clipPath: "inset(16% 0% 16% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: item,
              start: "top 84%",
            },
          },
        );

        gsap.fromTo(
          image,
          { scale: 1.14 },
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
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.04,
            scrollTrigger: {
              trigger: item,
              start: "top 76%",
            },
          },
        );
      });

      gsap.fromTo(
        ".blog-feed__load-more",
        { autoAlpha: 0, yPercent: 60, rotate: 2 },
        {
          autoAlpha: 1,
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".blog-feed__load-more",
            start: "top 86%",
          },
        },
      );

      window.setTimeout(() => ScrollTrigger.refresh(), 0);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToFeed = () => {
    document.getElementById("blog-feed-list")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showReadMoreCursor = () => {
    showCursor({ label: "Read more", hasRotation: true });
  };

  return (
    <div ref={rootRef} className="blog">
      <section className="blog-featured-article" aria-labelledby="blog-featured-title">
        <Link ref={featuredLinkRef} to={`/blog/${featuredArticle.slug}`} className="blog-featured-article__link">
          <div
            className="blog-featured-article__content"
            onMouseEnter={showReadMoreCursor}
            onMouseLeave={hideCursor}
          >
            <h1 id="blog-featured-title" className="blog-featured-article__title slash-light gutters">
              {featuredArticle.title}
            </h1>

            <div className="blog-featured-article__footer grid">
              <div className="blog-featured-article__subtitle">
                <h2 className="section-title--pt section-title--light section-title p7 ttu fw440">
                  <span className="fw300">/</span>Featured
                </h2>
              </div>
              <p className="blog-featured-article__excerpt p6">{featuredArticle.excerpt}</p>
              <p className="blog-featured-article__cta">
                <span className="arrow-link p1 fw440">
                  Read On <ArrowIcon />
                </span>
              </p>
            </div>
          </div>

          <figure className="blog-featured-article__fig">
            <img src={featuredArticle.image} alt="" className="base-image base-image--fit" />
          </figure>
          <div aria-hidden="true" className="acetate" />
        </Link>
      </section>

      <section className="blog-feed" aria-labelledby="blog-feed-title">
        <div className="blog-feed__hero">
          <div className="module-subtitle-title gutters">
            <h2 className="section-title p7 ttu fw440">
              <span className="fw300">/</span>What's going on
            </h2>
            <h3 id="blog-feed-title" className="module-subtitle-title__content h1 slash-light">
              Feed
            </h3>
          </div>
          <button aria-label="Scroll to content" className="blog-feed__scroll-btn" type="button" onClick={scrollToFeed}>
            <DownArrowIcon />
          </button>
        </div>

        <div className="gutters" id="blog-feed-list">
          <ul className="news-list">
            {articles.map((item) => (
              <NewsItem
                key={item.slug}
                item={item}
                onCursorEnter={showReadMoreCursor}
                onCursorLeave={hideCursor}
              />
            ))}
          </ul>

          <button className="blog-feed__load-more h1 slash-light" type="button">
            <span className="blog-feed__load-more__label">Load More</span>
            <DownArrowIcon className="blog-feed__svg" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default BlogSections;
