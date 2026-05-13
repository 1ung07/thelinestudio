import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import assets from "../../../utils";
import "./FeaturedWork.scss";

const featuredProjects = [
  {
    id: "01",
    title: "The Mountain",
    href: "/work/gorillaz-the-mountain-the-mooncave-and-the-sad-god",
    image: assets.images.gorillazMountainHero,
    video: assets.videos.featuredMountain,
  },
  {
    id: "02",
    title: "Marvel Snap / Hero",
    href: "/work/hero-marvel-snap",
    image: assets.images.marvelSnapHero,
    video: assets.videos.featuredMarvelSnap,
  },
  {
    id: "03",
    title: "Here, Tomorrow",
    href: "/work/spirit-blossom-beyond",
    image: assets.images.riotBlossomsStill,
    video: assets.videos.featuredSpiritBlossom,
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

const FeaturedWorkAsset = ({ project, setCardRef, isFirst }) => {
  return (
    <article
      ref={setCardRef}
      className={`home-featured-work-asset${isFirst ? " home-featured-work-asset--active" : ""}`}
    >
      <div className="home-featured-work-asset__wrapper">
        <div className="home-featured-work-asset__title-wrapper gutters">
          <h2 className="home-featured-work-asset__title h2--s">
            {project.title}
          </h2>
          <div className="home-featured-work-asset__cta">
            <ArrowLink href={project.href} label="View project" />
          </div>
        </div>

        <div className="home-featured-work-asset__fig-wrapper">
          <a
            href={project.href}
            className="home-featured-work-asset__fig-link"
            aria-label={`View ${project.title}`}
          >
            <figure className="home-featured-work-asset__fig bg-loading">
              <video
                className="base-video base-video--fit"
                poster={project.image}
                autoPlay
                muted
                loop
                playsInline
              >
                <source src={project.video} type="video/mp4" />
              </video>
            </figure>
          </a>
        </div>
      </div>
    </article>
  );
};

const FeaturedWork = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const scrollersRef = useRef([]);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);
      const scrollers = scrollersRef.current.filter(Boolean);

      cards.forEach((card, index) => {
        const wrapper = card.querySelector(".home-featured-work-asset__wrapper");
        const figWrapper = card.querySelector(".home-featured-work-asset__fig-wrapper");
        const media = card.querySelector(".home-featured-work-asset__fig video");
        const title = card.querySelector(".home-featured-work-asset__title");
        const cta = card.querySelector(".home-featured-work-asset__cta");
        const scroller = scrollers[index];
        const isFirst = index === 0;

        if (!scroller) return;

        gsap.set(card, {
          autoAlpha: 1,
          pointerEvents: isFirst ? "all" : "none",
          zIndex: index + 1,
        });

        gsap.set(wrapper, {
          yPercent: isFirst ? 0 : 110,
          xPercent: isFirst ? 0 : 15,
          rotate: isFirst ? 0 : 15,
          transformOrigin: "top left",
        });

        gsap.set(figWrapper, {
          yPercent: isFirst ? 0 : 130,
          xPercent: isFirst ? 0 : 20,
          rotate: isFirst ? 0 : 15,
        });

        gsap.set([title, cta], {
          autoAlpha: isFirst ? 1 : 0,
          yPercent: isFirst ? 0 : 30,
        });

        if (!isFirst) {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: scroller,
                start: "top bottom",
                end: "top top",
                scrub: true,
                onEnter: () => {
                  cards.forEach((item) => item.classList.remove("home-featured-work-asset--active"));
                  card.classList.add("home-featured-work-asset--active");
                  gsap.set(cards, { pointerEvents: "none" });
                  gsap.set(card, { pointerEvents: "all" });
                },
                onEnterBack: () => {
                  cards.forEach((item) => item.classList.remove("home-featured-work-asset--active"));
                  card.classList.add("home-featured-work-asset--active");
                  gsap.set(cards, { pointerEvents: "none" });
                  gsap.set(card, { pointerEvents: "all" });
                },
              },
            })
            .to(
              wrapper,
              {
                yPercent: 0,
                xPercent: 0,
                rotate: 0,
                ease: "none",
              },
              0,
            )
            .to(
              figWrapper,
              {
                yPercent: 0,
                xPercent: 0,
                rotate: 0,
                ease: "none",
              },
              0.06,
            );
        }

        gsap.to([title, cta], {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: scroller,
            start: isFirst ? "top bottom" : "top 55%",
            toggleActions: "play none none reverse",
          },
        });

        if (media) {
          gsap.fromTo(
            media,
            {
              scale: 1.12,
            },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: scroller,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="home-featured-work" aria-label="Featured work">
      <div className="home-featured-work__wrapper">
        <div className="home-featured-work__sticky">
          {featuredProjects.map((project, index) => (
            <FeaturedWorkAsset
              key={project.id}
              project={project}
              isFirst={index === 0}
              setCardRef={(element) => {
                cardsRef.current[index] = element;
              }}
            />
          ))}
        </div>
      </div>
      <div aria-hidden="true">
        {featuredProjects.map((project, index) => (
          <div
            key={`scroller-${project.id}`}
            ref={(element) => {
              scrollersRef.current[index] = element;
            }}
            className="home-featured-work__scroller"
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedWork;
