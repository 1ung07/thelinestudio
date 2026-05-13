import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { assets } from "../../../utils";
import "./Hero.scss";

const TheLineHeroLogo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 1684 317"
      aria-label="THE LINE"
      className="home-hero__logo"
    >
      <g className="logo__line">
        <path d="M1684 113.277v90.04H0v-90.04h1684Z" />
      </g>
      <g className="logo__letter logo__letter--t">
        <path className="logo__shape logo__shape--xy" d="M69.8047 0h95.9793v316.592H69.8047V0Z" />
        <path className="logo__shape logo__shape--xy" d="M235.586 0v90.0399H.001V0h235.585Z" />
      </g>
      <g className="logo__letter logo__letter--h">
        <path className="logo__shape logo__shape--xy" d="M258.852 0h95.979v316.592h-95.979V0Z" />
        <path className="logo__shape logo__shape--xy" d="M415.907 0h95.979v316.592h-95.979V0Z" />
      </g>
      <g className="logo__letter logo__letter--e">
        <path className="logo__shape logo__shape--xy" d="M535.156 0h95.979v316.592h-95.979V0Z" />
        <path className="logo__shape logo__shape--y" d="M735.842 226.551v90.04H535.158v-90.04h200.684Z" />
        <path className="logo__shape logo__shape--y" d="M735.842 0v90.0399H535.158V0h200.684Z" />
      </g>
      <g className="logo__letter logo__letter--l">
        <path className="logo__shape logo__shape--x" d="M852.18 0h95.979v316.592H852.18V0Z" />
        <path className="logo__shape logo__shape--y" d="M1035.41 226.551v90.04H852.177v-90.04h183.233Z" />
      </g>
      <g className="logo__letter logo__letter--i">
        <path className="logo__shape logo__shape--xy" d="M1058.68 0h95.98v316.592h-95.98V0Z" />
      </g>
      <g className="logo__letter logo__letter--n">
        <path className="logo__shape logo__shape--xy" d="M1177.93 0h95.98v316.592h-95.98V0Z" />
        <path className="logo__shape logo__shape--xy" d="M1177.93 0h95.98l186.14 316.592h-95.98L1177.93 0Z" />
        <path className="logo__shape logo__shape--xy" d="M1364.07 0h95.98v316.592h-95.98V0Z" />
      </g>
      <g className="logo__letter logo__letter--e">
        <path className="logo__shape logo__shape--xy" d="M1483.31 0h95.98v316.592h-95.98V0Z" />
        <path className="logo__shape logo__shape--y" d="M1684 226.551v90.04h-200.68v-90.04H1684Z" />
        <path className="logo__shape logo__shape--y" d="M1684 0v90.0399h-200.68V0H1684Z" />
      </g>
    </svg>
  );
};

const Hero = () => {
  const sectionRef = useRef(null);
  const figRef = useRef(null);
  const layerRef = useRef(null);
  const wrapperRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        figRef.current,
        {
          xPercent: -10,
          yPercent: 124,
          rotate: 15,
        },
        {
          xPercent: 0,
          yPercent: 0,
          rotate: 0,
          duration: 1.25,
          ease: "power4.out",
        },
      );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: layerRef.current,
            start: "top top+=1",
            end: "bottom top",
            scrub: true,
          },
        })
        .to(
          [layerRef.current, wrapperRef.current],
          {
            xPercent: -10,
            rotate: -15,
            transformOrigin: "bottom left",
            ease: "power1.in",
          },
          0,
        )
        .to(
          figRef.current,
          {
            scale: 1.05,
            ease: "none",
          },
          0,
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="home-hero home-hero--visible" aria-label="THE LINE Studio">
      <div className="home-hero__scroller">
        <div className="home-hero__sticky">
          <figure ref={figRef} className="home-hero__fig home-hero__fig--visible">
            <video
              className="base-video base-video--fit"
              poster={assets.images.gorillazMountain}
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={assets.videos.heroReel} type="video/mp4" />
            </video>
          </figure>
        </div>
      </div>

      <div ref={layerRef} aria-hidden="true" className="home-hero__layer acetate" />

      <div ref={wrapperRef} className="home-hero__wrapper">
        <TheLineHeroLogo />
      </div>
    </section>
  );
};

export default Hero;
