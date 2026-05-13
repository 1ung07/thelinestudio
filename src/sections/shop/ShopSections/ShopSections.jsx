import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { assets } from "../../../utils";
import "./ShopSections.scss";

gsap.registerPlugin(MotionPathPlugin);

const gumroadAssets = [
  assets.images.shopGumroadHeavenlyVessel,
  assets.images.shopGumroadHeavenlyVesselTwo,
  assets.images.shopGumroadArtworkBook,
  assets.images.shopGumroadGrandPiton,
  assets.images.shopGumroadBuzz,
  assets.images.shopGumroadIgnasi,
  assets.images.shopGumroadNinjaRabbit,
  assets.images.shopGumroadBeats,
];

const GumroadPanel = ({ figsRef, pathRef }) => {
  const setFigRef = (element, index) => {
    figsRef.current[index] = element;
  };

  return (
    <a
      href="https://theline.gumroad.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="shop-gumroad"
    >
      <div className="shop-gumroad__title-wrapper">
        <h1 className="shop-gumroad__title h2">
          Digital
          <br />
          Products
        </h1>
        <small className="shop-gumroad__count p6">[&nbsp;{gumroadAssets.length}&nbsp;]</small>
      </div>

      <p className="shop-gumroad__subtitle ttu">One-time purchase, lifetime updates. Go go go!</p>

      <span className="shop-gumroad__link-label h3 slash-light ttu">
        Visit the vault
        <svg
          className="shop-gumroad__link-label-svg"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 22 19"
          aria-hidden="true"
        >
          <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
        </svg>
      </span>

      <div className="shop-gumroad__fig-wrapper" aria-hidden="true">
        <span className="shop-gumroad__path">
          <svg viewBox="0 0 989 891" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path ref={pathRef} d="M2 873.5C627.5 953 988.5 281 977.5 0.5" stroke="#FF0000" strokeWidth="21" />
          </svg>
        </span>
        {gumroadAssets.map((asset, index) => (
          <figure className="shop-gumroad__fig" key={asset} ref={(element) => setFigRef(element, index)}>
            <img src={asset} alt="" loading={index > 1 ? "lazy" : "eager"} />
          </figure>
        ))}
      </div>
    </a>
  );
};

const DropshopPanel = () => {
  return (
    <div className="shop-dropshop">
      <figure className="shop-dropshop__fig">
        <img src={assets.images.shopDropshopBackground} alt="" />
      </figure>
      <span className="acetate shop-dropshop__acetate" aria-hidden="true" />

      <a
        href="https://editions.thelinestudio.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="shop-dropshop__wrapper"
      >
        <figure className="shop-dropshop__logo">
          <img src={assets.images.shopDropshopLogo} alt="THE LINE Editions" />
        </figure>

        <h3 className="shop-dropshop__subtitle ttu">
          Limited release items from THE LINE crew.
          <br />
          Get yours before it&apos;s gone, literally!
        </h3>

        <div className="shop-dropshop__footer slash-light ttu">
          <span className="h3 slash-light">The shop is closed!</span>
          <span className="shop-dropshop__meta p6 fw440 ttu">Next Drop / 29.05.26</span>
        </div>
      </a>
    </div>
  );
};

const ShopSections = () => {
  const rootRef = useRef(null);
  const gumroadFigsRef = useRef([]);
  const gumroadPathRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    let motionTimeline;
    let spinTimeline;
    let mm;

    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({ delay: 0.4 });

      introTl
        .fromTo(
          ".shop__col:first-child .shop-gumroad__title-wrapper, .shop__col:first-child .shop-gumroad__subtitle, .shop__col:first-child .shop-gumroad__link-label",
          { autoAlpha: 0, y: 38 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: "power4.out", stagger: 0.08 },
          0,
        )
        .fromTo(
          ".shop-dropshop__fig",
          { autoAlpha: 0, scale: 1.08 },
          { autoAlpha: 1, scale: 1, duration: 1.1, ease: "expo.out" },
          0.12,
        )
        .fromTo(
          ".shop-dropshop__acetate",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.55, ease: "power2.out" },
          0.28,
        )
        .fromTo(
          ".shop-dropshop__logo, .shop-dropshop__subtitle, .shop-dropshop__footer",
          { autoAlpha: 0, y: 42 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: "power4.out", stagger: 0.08 },
          0.35,
        );

      mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const figures = gumroadFigsRef.current.filter(Boolean);
        const path = gumroadPathRef.current;

        if (!figures.length || !path) return undefined;

        const each = 1;
        const duration = 5;
        const cycleOffset = figures.length * (each / duration);

        motionTimeline?.kill();
        spinTimeline?.kill();

        motionTimeline = gsap.timeline();
        motionTimeline.to(figures, {
          motionPath: {
            path,
            align: path,
            alignOrigin: [0.5, 0.5],
          },
          duration,
          ease: "none",
          stagger: {
            each,
            repeat: -1,
            repeatDelay: each + cycleOffset,
          },
        });
        motionTimeline.progress(0.5);

        gsap.to(".shop-gumroad__path", {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        });

        gsap.fromTo(
          figures,
          { scale: 0 },
          {
            scale: 1,
            ease: "power4.out",
            duration: 0.8,
            stagger: {
              each: 0.1,
              from: "edges",
            },
          },
        );

        spinTimeline = gsap.timeline();
        spinTimeline.to(
          figures.filter((_, index) => index % 2 !== 0),
          {
            rotate: 360,
            duration: duration * 2,
            ease: "none",
            stagger: {
              each,
              repeat: -1,
            },
          },
          0,
        );

        return () => {
          motionTimeline?.kill();
          spinTimeline?.kill();
        };
      });
    }, rootRef);

    return () => {
      mm?.revert();
      motionTimeline?.kill();
      spinTimeline?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="shop page-bg">
      <div className="shop__col">
        <GumroadPanel figsRef={gumroadFigsRef} pathRef={gumroadPathRef} />
      </div>
      <div className="shop__col">
        <DropshopPanel />
      </div>
    </div>
  );
};

export default ShopSections;
