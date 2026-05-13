import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import assets from "../../utils";
import { Link } from "react-router-dom";
import "./Footer.scss";

const navItems = ["Home", "Work", "Entertainment", "About", "Feed", "Podcast", "Contact", "Shop"];
const navPath = {
  Home: "/",
  Feed: "/blog",
};

const socials = [
  ["YouTube", "https://www.youtube.com/THELINEanimation"],
  ["Instagram", "https://www.instagram.com/thelineanimation/"],
  ["TikTok", "https://www.tiktok.com/@thelineanimation"],
  ["X", "https://x.com/thelinestudio"],
  ["Facebook", "https://www.facebook.com/thelineanimationstudio"],
  ["LinkedIn", "https://www.linkedin.com/company/the-line-studio/"],
];

const FooterWordmark = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 126 22"
      className="footer__svg"
      aria-hidden="true"
    >
      <path d="M126 14.14V7.86h-8.397V6.28H126V0h-15.128v7.86h-1.689V0h-6.708v7.86h-1.689L95.744 0h-6.709v7.86h-1.688V0h-6.709v7.86h-8.397V0H65.51v7.86H45.362V6.28h8.42V0H38.653v7.86h-1.711V0h-6.708v7.86H25.19V0h-6.709v7.86h-6.73V6.28h5.042V0H0v6.28h5.043v1.58H0v6.28h5.043V22h6.708v-7.86h6.731V22h6.709v-7.86h5.043V22h6.708v-7.86h1.711V22h15.129v-6.28h-8.42v-1.58H65.51V22h13.44v-6.28h-6.71v-1.58h8.397V22h6.709v-7.86h1.688V22h6.709v-7.86h1.688l5.043 7.86h6.708v-7.86h1.689V22H126v-6.28h-8.397v-1.58z" />
    </svg>
  );
};

const FooterCol = ({ title, children }) => {
  return (
    <div className="footer-col">
      <h2 className="section-title p7 ttu fw440">
        <span className="fw300">/</span>
        {title}
      </h2>
      {children}
    </div>
  );
};

const FooterCta = () => {
  const labelRef = useRef(null);
  const cloneSvgRef = useRef(null);
  const enterTlRef = useRef(null);
  const leaveTlRef = useRef(null);
  const text = "Let's Talk";

  useLayoutEffect(() => {
    const buildTimelines = () => {
      const letters = labelRef.current?.querySelectorAll("span");
      const svgWidth = cloneSvgRef.current?.getBoundingClientRect().width || 80;

      if (!letters?.length) return;

      enterTlRef.current?.kill();
      leaveTlRef.current?.kill();

      enterTlRef.current = gsap.timeline({ paused: true });
      leaveTlRef.current = gsap.timeline({ paused: true });

      letters.forEach((letter, index) => {
        enterTlRef.current
          .to(
            letter,
            {
              autoAlpha: 0,
              duration: 0.055,
              ease: "steps(1)",
            },
            0.025 * index,
          )
          .set(
            letter,
            {
              x: svgWidth + 20,
            },
            0.025 * (letters.length + 1),
          )
          .to(
            letter,
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.16,
              ease: "power3.out",
            },
            0.025 * (letters.length + 1) + 0.025 * index,
          );

        leaveTlRef.current
          .set(
            letter,
            {
              autoAlpha: 0,
            },
            0.025 * index,
          )
          .set(
            letter,
            {
              x: 0,
            },
            0.025 + 0.01 * (letters.length + 1),
          )
          .to(
            letter,
            {
              autoAlpha: 1,
              duration: 0.08,
              ease: "steps(1)",
            },
            0.01 * (letters.length + 1) + 0.025 * index,
          );
      });
    };

    buildTimelines();
    window.addEventListener("resize", buildTimelines);

    return () => {
      window.removeEventListener("resize", buildTimelines);
      enterTlRef.current?.kill();
      leaveTlRef.current?.kill();
    };
  }, []);

  const handleEnter = () => {
    enterTlRef.current?.play(0);
  };

  const handleLeave = () => {
    if (enterTlRef.current?.isActive()) enterTlRef.current.pause();
    leaveTlRef.current?.play(0);
  };

  return (
    <Link
      className="footer-cta h1"
      to="/contact"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <svg
        ref={cloneSvgRef}
        className="footer-cta__svg footer-cta__svg--clone"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 22 19"
        aria-hidden="true"
      >
        <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
      </svg>
      <span ref={labelRef} className="footer-cta__label">
        {text.split("").map((letter, index) => (
          <span key={`${letter}-${index}`}>{letter === " " ? "\u00a0" : letter}</span>
        ))}
      </span>
      <svg
        className="footer-cta__svg footer-cta__svg--main"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 22 19"
        aria-hidden="true"
      >
        <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
      </svg>
    </Link>
  );
};

const Footer = () => {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const svgWrapperRef = useRef(null);
  const stickyInnerRef = useRef(null);
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    let resizeObserver;
    let mm;
    const ctx = gsap.context(() => {
      const setFooterSpace = () => {
        if (!containerRef.current || !contentRef.current) return;
        const contentHeight = contentRef.current.getBoundingClientRect().height;
        gsap.set(containerRef.current, { paddingBottom: contentHeight + 8 });
      };

      setFooterSpace();
      resizeObserver = new ResizeObserver(setFooterSpace);
      resizeObserver.observe(contentRef.current);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      mm = gsap.matchMedia();

      mm.add("(max-width: 1023px)", () => {
        gsap.to(svgWrapperRef.current, {
          xPercent: -14,
          yPercent: -40,
          rotate: -6,
          transformOrigin: "top left",
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top top",
            end: "max",
            scrub: true,
          },
        });
      });

      mm.add("(min-width: 1024px)", () => {
        gsap.to(svgWrapperRef.current, {
          xPercent: -7,
          rotate: -6,
          transformOrigin: "top left",
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top top",
            end: "max",
            scrub: true,
          },
        });
      });

      gsap.fromTo(
        stickyInnerRef.current,
        { yPercent: 15 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "bottom bottom",
            end: "max",
            scrub: true,
          },
        },
      );

      window.setTimeout(() => {
        setFooterSpace();
        ScrollTrigger.refresh();
      }, 0);

    }, containerRef);

    return () => {
      resizeObserver?.disconnect();
      mm?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <footer ref={containerRef} className="footer">
      <div className="footer__wrapper footer__wrapper--cta gutters">
        <FooterCta />
      </div>

      <div ref={wrapperRef} className="footer__wrapper">
        <div ref={svgWrapperRef} className="footer__svg-wrapper gutters">
          <FooterWordmark />
        </div>
      </div>

      <div className="footer__scroller">
        <div className="footer__sticky">
          <div ref={stickyInnerRef} className="footer__sticky-inner">
            <div ref={contentRef} className="footer__content grid">
              <FooterCol title="Reach out">
                <p className="footer-col__copy footer-col__copy--big p1">
                  <a href="mailto:info@thelinestudio.com">info@thelinestudio.com</a>
                  <br />
                  <em>/</em> <a href="tel:+442030020224">44 (0)20 30020224</a>
                </p>
              </FooterCol>

              <div className="footer__inner">
                <FooterCol title="Find us">
                  <a
                    className="footer-col__copy footer-col__copy-link p5"
                    href="https://maps.app.goo.gl/fe8KazXCfyXxniSV6"
                    target="_blank"
                    rel="noreferrer"
                  >
                    The Line Animation Studio Ltd
                    <br />
                    Studio 01
                    <br />
                    De Beauvoir Block, 92-96
                    <br />
                    De Beauvoir Road
                    <br />
                    London, N1 4EN
                  </a>
                </FooterCol>

                <FooterCol title="Social">
                  <ul className="footer-col__list p5">
                    {socials.map(([label, href]) => (
                      <li key={label}>
                        <a className="footer-col__link" href={href} target="_blank" rel="noreferrer">
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </FooterCol>

                <FooterCol title="Nav">
                  <ul className="footer-col__list p5">
                    {navItems.map((label) => (
                      <li key={label}>
                        <Link className="footer-col__link" to={navPath[label] || `/${label.toLowerCase()}`}>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </FooterCol>
              </div>

              <div className="footer__newsletter">
                <p className="footer__newsletter-label h5">Newsletter</p>
              </div>

              <div className="footer__bottom p4 ttu fw440 slash-light">
                <p className="footer__copyrights">
                  © <span>THE LINE ANIMATION STUDIO</span> {new Date().getFullYear()}
                </p>
                <i className="footer__copyrights-slash"> / </i>
                <Link to="/privacy">Privacy</Link>
              </div>

              <figure className="footer__fig" aria-hidden="true">
                <img src={assets.images.tshirtIllustration} alt="" />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
