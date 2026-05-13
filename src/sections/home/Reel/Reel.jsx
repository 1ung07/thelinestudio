import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import assets from "../../../utils";
import "./Reel.scss";

const Reel = () => {
  const sectionRef = useRef(null);
  const figRef = useRef(null);
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const fullVideoRef = useRef(null);
  const contentRefs = useRef([]);
  const [isOpen, setIsOpen] = useState(false);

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
        {
          autoAlpha: 0,
          scale: 0.82,
          rotate: 6,
        },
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
          .to(
            figRef.current,
            {
              yPercent: 0,
              rotate: 0,
              duration: 0.9,
            },
            0.1,
          )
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

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <section
      ref={sectionRef}
      className={`player-alt home-reel gutters${isOpen ? " player-alt--open" : ""}`}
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
        onClick={() => setIsOpen(true)}
        className="player-alt__btn"
        aria-label="Play showreel"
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
          <p>
            Showreel <em>/</em> 2025
          </p>
        </div>
        <p className="player-alt__meta player-alt__meta--center ttu">
          <span className="player-alt__dot" aria-hidden="true" />
          1:26
        </p>
        <p className="player-alt__meta player-alt__meta--right ttu">
          THE LINE &copy; MMXXVI
        </p>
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
        <button
          type="button"
          className="player-alt__close p7 ttu fw440"
          onClick={handleClose}
        >
          Close
        </button>
      </div>
    </section>
  );
};

export default Reel;
