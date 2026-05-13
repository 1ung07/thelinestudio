import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import assets from "../../../utils";
import "./AboutPreview.scss";

const awards = [
  { label: "BAFTA", href: "https://awards.bafta.org/award/2014/film/british-short-animation" },
  { label: "AD YOUNG GUN AWARD", href: "https://www.oneclub.org/awards/youngguns/12/-bio/yg12-4630-sam-taylor" },
  { label: "BRITISH ANIMATION AWARDS", href: "https://www.britishanimationawards.com/winners/channel-4-the-great-british-bake-off-2023-official-trailer/" },
  { label: "ANNECY", href: "https://www.annecyfestival.com/en/the-mifa/xr-and-video-games-content/xrgames" },
  { label: "CLIO", href: "https://clios.com/awards/winner/design-craft/channel-4/channel-4-idents-513240" },
  { label: "BRITISH ARROWS", href: "https://www.britisharrows.com/winners/2024-2/idents-2023-2" },
  { label: "LONDON MUSIC VIDEO AWARDS", href: "https://www.londonmva.com/nominees" },
  { label: "D&AD", href: "https://www.dandad.org/awards/professional/2024/237770/channel-4-idents/" },
];

const mentions = [
  "GQ",
  "NME",
  "THE VERGE",
  "VARIETY",
  "THE HOLLYWOOD REPORTER",
  "THE LOS ANGELES TIMES",
  "THE TONIGHT SHOW WITH JIMMY FALLON",
  "BBC",
  "WIRED MAGAZINE",
  "THE INDEPENDENT",
  "THE SUNDAY TIMES",
  "ROLLING STONE",
  "THE TELEGRAPH",
  "PLAYBOY",
  "COSMOPOLITAN",
  "E ONLINE",
  "NERDIST",
  "NBC NEWS",
  "POLYGON",
  "HYPEBEAST",
];

const StudioSection = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const figsWrapperRef = useRef(null);
  const figsRef = useRef([]);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    let mm;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        {
          xPercent: -20,
          yPercent: 20,
          rotate: 16,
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

      const [firstFig, secondFig] = figsRef.current;
      mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: figsWrapperRef.current,
            start: "top 102%",
            end: "top 15%",
            scrub: true,
          },
        });

        tl.fromTo(
          firstFig,
          { xPercent: -45, yPercent: 20, rotate: 4.89 },
          { xPercent: 0, yPercent: 0, rotate: 0, ease: "power1.inOut" },
          0,
        ).fromTo(
          secondFig,
          { xPercent: 25, yPercent: 0, rotate: 8 },
          { xPercent: 45, yPercent: -10, rotate: 4.89, ease: "power1.inOut" },
          0,
        );
      });

      mm.add("(max-width: 1023px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: figsWrapperRef.current,
            start: "top 102%",
            end: "top 20%",
            scrub: true,
          },
        });

        tl.fromTo(
          firstFig,
          { xPercent: -35, yPercent: 18, rotate: 4.89 },
          { xPercent: 0, yPercent: 0, rotate: 0, ease: "power1.inOut" },
          0,
        ).fromTo(
          secondFig,
          { xPercent: 8, yPercent: 10, rotate: 8 },
          { xPercent: 16, yPercent: -10, rotate: 4.89, ease: "power1.inOut" },
          0,
        );
      });

      gsap.fromTo(
        ".home-about__content > *",
        {
          autoAlpha: 0,
          y: 40,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".home-about__content",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    return () => {
      mm?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="home-about" aria-labelledby="home-about-title">
      <div ref={headerRef} className="home-about__header-wrapper">
        <div className="home-about__header">
          <div className="module-subtitle-title gutters">
            <h2 className="section-title p7 ttu fw440">
              <span className="fw300">/</span>
              Make your mark
            </h2>
            <h1 id="home-about-title" className="module-subtitle-title__content h1">
              The Studio
            </h1>
          </div>
        </div>
      </div>

      <div className="home-about__grid grid">
        <div ref={figsWrapperRef} className="home-about__figs">
          <figure
            ref={(element) => {
              figsRef.current[0] = element;
            }}
            className="home-about__fig"
          >
            <img
              src={assets.images.studioPhotoOne}
              alt=""
              className="base-image base-image--fit"
            />
          </figure>
          <figure
            ref={(element) => {
              figsRef.current[1] = element;
            }}
            className="home-about__fig"
          >
            <img
              src={assets.images.studioPhotoTwo}
              alt=""
              className="base-image base-image--fit"
            />
          </figure>
        </div>

        <div className="home-about__content">
          <div className="home-about__block-title">
            <h3 className="section-title p7 ttu fw440">
              <span className="fw300">/</span>
              The lowdown
            </h3>
          </div>
          <div className="p2 home-about__copy">
            <p>
              We&rsquo;re a globally renowned animation studio based in East LDN. We
              work across advertising interactive media, music videos and our own
              original content.
            </p>
          </div>

          <div className="home-about__block-title">
            <h3 className="section-title p7 ttu fw440">
              <span className="fw300">/</span>
              Awards &amp; Mentions
            </h3>
          </div>
          <div className="home-about__awards p6">
            <ul>
              {awards.map((award) => (
                <li key={award.label}>
                  <a href={award.href} target="_blank" rel="noreferrer">
                    {award.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul>
              {mentions.map((mention) => (
                <li key={mention}>{mention}</li>
              ))}
            </ul>
          </div>

          <div className="home-about__quote-wrapper">
            <p className="home-about__quote h5">&ldquo;BELLISSIMO&rdquo;</p>
            <p className="home-about__author p7 fw440">- GUILLERMO DEL TORO</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioSection;
