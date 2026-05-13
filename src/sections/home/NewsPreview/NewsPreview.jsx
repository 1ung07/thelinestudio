import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import assets from "../../../utils";
import "./NewsPreview.scss";

const newsItems = [
  {
    slug: "lbb-x-the-line",
    title: "Inside Gorillaz's New Esoteric Animated Film",
    excerpt:
      "Co-directors Max Taylor and Tim McCourt from The Line talk to Laura Swinton Gupta about their deep dive into mid century animation techniques that took Noodle, 2-D and the gang on a transcendent trip to India for new Gorillaz album The Mountain.",
    date: "2026-02-27",
    formattedDate: ["27", "02", "2026"],
    tag: "Studio News",
    image: assets.images.gorillazMountain,
  },
  {
    slug: "im-a-celeb-south-africa",
    title: "THE LINE Brings The Jungle to Life in Animated Promo for I'm a Celebrity... South Africa!",
    excerpt:
      "We partnered with ITV Creative to create an animated centerpiece for the highly anticipated I'm a Celebrity... South Africa! All Stars promo, set against the dramatic backdrop of South Africa.",
    date: "2026-03-13",
    formattedDate: ["13", "03", "2026"],
    tag: "Studio News",
    image: assets.images.itvFilmStill,
  },
];

const ArrowLink = ({ href, label }) => {
  return (
    <a href={href} className="arrow-link--full-length arrow-link p1 fw440">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 22 19"
        className="arrow-link__svg arrow-link__svg--clone"
        aria-hidden="true"
      >
        <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
      </svg>
      <span className="arrow-link__label">{label}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 22 19"
        className="arrow-link__svg arrow-link__svg--main"
        aria-hidden="true"
      >
        <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
      </svg>
    </a>
  );
};

const NewsDate = ({ parts, date }) => {
  return (
    <time className="p7 ttu fw440 slash-light" dateTime={date}>
      <i>/</i> {parts[0]}
      <i>/</i>
      {parts[1]}
      <i>/</i>
      {parts[2]}
    </time>
  );
};

const NewsItem = ({ item }) => {
  return (
    <li className="news-item">
      <a href={`/blog/${item.slug}`} className="news-item__link">
        <figure className="news-item__fig bg-loading">
          <img src={item.image} alt="" className="base-image base-image--fit" />
        </figure>
        <span>
          <span className="news-item__subtitle">
            <p className="p7 ttu fw440">
              <span className="fw300">/ </span>
              {item.tag}&nbsp;
            </p>
            <NewsDate parts={item.formattedDate} date={item.date} />
          </span>
          <h3 className="news-item__title h5 ttu slash-light">{item.title}</h3>
          <p className="news-item__excerpt p6">{item.excerpt}</p>
        </span>
      </a>
    </li>
  );
};

const NewsPreview = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".home-featured-news__header",
        {
          xPercent: -12,
          yPercent: 15,
          rotate: 9,
          transformOrigin: "left",
        },
        {
          xPercent: 0,
          yPercent: 0,
          rotate: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "top center",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        [".home-featured-news__cta", ".news-item"],
        {
          autoAlpha: 0,
          y: 46,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".news-list",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.utils.toArray(".news-item__fig img").forEach((image) => {
        gsap.fromTo(
          image,
          { scale: 1.12 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: image.closest(".news-item"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="home-featured-news" aria-labelledby="home-featured-news-title">
      <div className="home-featured-news__header">
        <div className="module-subtitle-title gutters">
          <h2 className="section-title p7 ttu fw440">
            <span className="fw300">/</span>
            From the studio
          </h2>
          <h1 id="home-featured-news-title" className="module-subtitle-title__content h1">
            News
          </h1>
        </div>
      </div>

      <div className="gutters">
        <div className="home-featured-news__cta">
          <ArrowLink href="/blog" label="See All" />
        </div>
        <ul className="news-list">
          {newsItems.map((item) => (
            <NewsItem key={item.slug} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default NewsPreview;
