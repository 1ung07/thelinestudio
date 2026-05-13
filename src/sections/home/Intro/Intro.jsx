import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./Intro.scss";

const ArrowLink = ({ href, label, count }) => {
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
      <span className="arrow-link__label">
        {label}
        {count ? <small className="arrow-link__count"> [{count}] </small> : null}
      </span>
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

const Intro = () => {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapperRef.current,
        {
          xPercent: -10,
          rotate: 8,
          transformOrigin: "left",
        },
        {
          xPercent: 0,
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

      gsap.to(sectionRef.current, {
        xPercent: -10,
        yPercent: 5,
        rotate: -4,
        transformOrigin: "right",
        ease: "power1.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 35%",
          end: "bottom top-=50%",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="home-intro" aria-labelledby="home-intro-title">
      <div ref={wrapperRef} className="home-intro__wrapper gutters">
        <div className="module-subtitle-title gutters">
          <h2 className="section-title p7 ttu fw440">
            <span className="fw300">/</span>
            About The Line
          </h2>
          <h1 id="home-intro-title" className="module-subtitle-title__content h1 slash-light">
            <span className="text-splitter">Highlights</span>
          </h1>
        </div>

        <div className="home-intro__links">
          <ArrowLink href="/work" label="The Work" count="85" />
          <ArrowLink href="/about" label="The Studio" />
        </div>
      </div>
    </section>
  );
};

export default Intro;
