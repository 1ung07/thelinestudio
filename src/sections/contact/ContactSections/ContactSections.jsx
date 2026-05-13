import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import assets from "../../../utils";
import "./ContactSections.scss";

const addressUrl = "https://maps.app.goo.gl/fe8KazXCfyXxniSV6";

const detailsItems = [
  {
    title: "Contact",
    subtitle: "People",
    asset: assets.images.contactDetailsPeople,
    items: [
      {
        subtitle: "Commercials/Branded Content",
        lines: ["Laura Breaden"],
        links: [{ label: "newbusiness@thelinestudio.com", href: "mailto:newbusiness@thelinestudio.com" }],
      },
      {
        subtitle: "Head of Development / IP",
        lines: ["Lisa A. Smith"],
        links: [{ label: "entertainment@thelinestudio.com", href: "mailto:entertainment@thelinestudio.com" }],
        note: "*we're unfortunately unable to accept unsolicited submissions for IP development",
      },
      {
        subtitle: "Games",
        lines: ["James Duveen"],
        links: [{ label: "james@thelinestudio.com", href: "mailto:james@thelinestudio.com" }],
        note: "*we're unfortunately unable to accept unsolicited submissions for IP development",
      },
    ],
  },
  {
    title: "Reps",
    subtitle: "Agency",
    asset: assets.images.contactDetailsReps,
    items: [
      {
        subtitle: "USA / Free Agents",
        lines: ["Patricia Claire", "Angela Kaper", "Xavier Egubide"],
        links: [
          { label: "patricia@freeagents.co", href: "mailto:patricia@freeagents.co" },
          { label: "angela@freeagents.co", href: "mailto:angela@freeagents.co" },
          { label: "xavier@freeagents.co", href: "mailto:xavier@freeagents.co" },
        ],
      },
      {
        subtitle: "Contact Free Agents",
        links: [
          { label: "+1 212.255.2252", href: "tel:+12122552252" },
          { label: "pax@freeagents.co", href: "mailto:pax@freeagents.co" },
        ],
      },
    ],
  },
  {
    title: "Socials",
    subtitle: "Follow us",
    asset: assets.images.contactDetailsSocials,
    items: [
      {
        subtitle: "Networks",
        links: [
          { label: "Instagram", href: "https://www.instagram.com/thelineanimation" },
          { label: "YouTube", href: "https://www.youtube.com/THELINEanimation" },
          { label: "X", href: "https://x.com/thelinestudio" },
          { label: "Facebook", href: "https://www.facebook.com/thelineanimation" },
          { label: "LinkedIn", href: "https://www.linkedin.com/company/the-line-studio" },
          { label: "Vimeo", href: "https://vimeo.com/thelineanimation" },
        ],
      },
    ],
  },
];

const faqs = [
  {
    question: "Who is THE LINE?",
    answer:
      "Our studio was founded by six animators and artists who, while renting a space in East London, created short films. They established THE LINE as a brand in 2013, and the studio has grown and levelled up ever since. We're now 30+ in-house staff strong.",
  },
  {
    question: "What does your process look like?",
    answer:
      "Each project is unique, so we tailor our approach to suit. We typically start with a creative brief and script, whether it's well-defined or still in development. From there, we move into concepting, character design, storyboarding, and animatics before animation, effects, and final delivery.",
  },
  {
    question: "How much for an animation?",
    answer:
      "Our pricing is based on several factors, including the style, length, complexity of the project, and the level of detail required. We typically work on larger-scale projects, but we're always willing to have a conversation about how we can tailor our services to fit your budget.",
  },
  {
    question: "How can I work at THE LINE?",
    answer:
      "We have a full time in-house team and work with freelancers regularly. Check out our jobs listings to apply for any open permanent roles. We're also consistently looking to expand our pool of talented freelancers, so send your portfolio and CV when relevant roles open.",
  },
  {
    question: "Do you offer work experience or internships?",
    answer:
      "At times we do, but there are a few factors that decide whether we can accommodate these programmes each year. If we are able to, we announce it on our social media channels and on our website.",
  },
  {
    question: "Can I send you my script or film idea?",
    answer:
      "Thanks so much for thinking of us for your creative project, but we do not accept any kind of creative submissions. All of our ideas and stories are developed internally and for legal reasons we cannot consider unsolicited creative material.",
  },
];

const ArrowIcon = ({ className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 19" className={className} aria-hidden="true">
    <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
  </svg>
);

const DownArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 79 91" aria-hidden="true">
    <path d="m7.233 44.216 32.196 32.52 32.196-32.662L79 51.205 39.43 91 0 51.348zM44.961 0v82.014H33.898V0z" />
  </svg>
);

const SectionHeading = ({ subtitle, title, className = "" }) => (
  <div className={`module-subtitle-title gutters${className ? ` ${className}` : ""}`}>
    <h2 className="section-title p7 ttu fw440">
      <span className="fw300">/</span>
      {subtitle}
    </h2>
    <h3 className="module-subtitle-title__content h1 slash-light">{title}</h3>
  </div>
);

const SubtitleCopy = ({ subtitle, children }) => (
  <div className="module-subtitle-copy gutters">
    <h2 className="section-title p7 ttu fw440">
      <span className="fw300">/</span>
      {subtitle}
    </h2>
    <div className="module-subtitle-copy__content h3 fw470">{children}</div>
  </div>
);

const DetailList = ({ items }) => (
  <div className="contact-detail-list">
    {items.map((item) => (
      <div className="contact-detail-list__item" key={item.subtitle}>
        <p className="contact-detail-list__subtitle p7 ttu fw440 slash-light">
          <em>/</em> {item.subtitle}
        </p>
        <div className="contact-detail-list__copy p6">
          {item.lines?.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {item.links?.map((link) => (
            <a href={link.href} rel="noopener noreferrer" target={link.href.startsWith("http") ? "_blank" : "_self"} key={link.href}>
              {link.label}
            </a>
          ))}
          {item.note ? <p className="contact-detail-list__note">{item.note}</p> : null}
        </div>
      </div>
    ))}
  </div>
);

const FaqItem = ({ item, index }) => {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <article className={`contact-faq${isOpen ? " contact-faq--open" : ""}`}>
      <button className="contact-faq__button" type="button" onClick={() => setIsOpen((current) => !current)}>
        <span className="contact-faq__title h3 ttu fw440">{item.question}</span>
        <span className="contact-faq__icon" aria-hidden="true" />
      </button>
      <div className="contact-faq__content">
        <p className="contact-faqs__content p5">{item.answer}</p>
      </div>
    </article>
  );
};

const ContactSections = () => {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const createHeroScroll = () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".contact-hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          })
          .to(
            ".contact-hero__wrapper",
            {
              yPercent: -20,
              xPercent: 10,
              rotate: 8,
              transformOrigin: "top right",
              ease: "none",
            },
            0,
          )
          .to(
            ".contact-hero__fg-fig",
            {
              yPercent: -40,
              xPercent: 10,
              rotate: 8,
              transformOrigin: "top left",
              ease: "none",
            },
            0,
          )
          .to(
            ".contact-hero__fg-inner",
            {
              yPercent: -50,
              rotate: 8,
              transformOrigin: "top left",
              ease: "none",
            },
            0,
          )
          .to(
            ".contact-hero__bg",
            {
              yPercent: -10,
              ease: "none",
            },
            0,
          );
      };

      gsap
        .timeline({
          delay: 0.5,
          onComplete: createHeroScroll,
        })
        .fromTo(
          ".contact-hero__wrapper",
          { yPercent: 100 },
          { yPercent: 0, duration: 1, clearProps: "transform", ease: "expo.out" },
          0,
        )
        .fromTo(
          ".contact-hero__fg-fig",
          {
            yPercent: 120,
            xPercent: -10,
            rotate: 6,
            transformOrigin: "top right",
          },
          {
            yPercent: 0,
            xPercent: 0,
            rotate: 0,
            duration: 1.3,
            clearProps: "transform,transformOrigin",
            ease: "expo.out",
          },
          0.2,
        )
        .fromTo(
          ".contact-hero__fg-inner",
          {
            yPercent: 120,
            xPercent: -20,
            rotate: 8,
            transformOrigin: "top left",
          },
          {
            yPercent: 0,
            xPercent: 0,
            rotate: 0,
            duration: 1,
            clearProps: "transform,transformOrigin",
            ease: "expo.out",
          },
          0.3,
        )
        .fromTo(
          ".contact-hero__title-wrapper, .contact-hero__details",
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.75, ease: "power4.out", stagger: 0.08 },
          0.55,
        );

      gsap.fromTo(
        ".contact-details .module-subtitle-copy .section-title, .contact-details .module-subtitle-copy__content",
        { autoAlpha: 0, yPercent: 65, rotate: 2 },
        {
          autoAlpha: 1,
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: ".contact-details",
            start: "top 72%",
          },
        },
      );

      gsap.utils.toArray(".contact-details__list-item").forEach((card, index) => {
        const figure = card.querySelector(".contact-details__list-item-fig");
        const image = card.querySelector(".contact-details__list-item-fig img");
        const content = card.querySelectorAll(".section-title, .contact-details__list-item-title, .contact-detail-list__item");

        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 80, rotate: index % 2 ? -2 : 2 },
          {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            duration: 0.9,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
            },
          },
        );

        gsap.fromTo(
          figure,
          { clipPath: "inset(15% 0% 15% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
            },
          },
        );

        gsap.fromTo(
          image,
          { scale: 1.12 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          content,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.045,
            scrollTrigger: {
              trigger: card,
              start: "top 72%",
            },
          },
        );
      });

      gsap.fromTo(
        ".contact-jobs__header .section-title, .contact-jobs__header .module-subtitle-title__content, .contact-jobs__dot, .contact-jobs__meta, .contact-jobs__list",
        { autoAlpha: 0, yPercent: 70, rotate: 3 },
        {
          autoAlpha: 1,
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.055,
          scrollTrigger: {
            trigger: ".contact-jobs",
            start: "top 76%",
          },
        },
      );

      gsap.fromTo(
        ".contact-jobs__fig",
        { autoAlpha: 0, xPercent: 18, yPercent: 18, rotate: -4 },
        {
          autoAlpha: 1,
          xPercent: 0,
          yPercent: 0,
          rotate: 0,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".contact-jobs",
            start: "top 76%",
          },
        },
      );

      gsap.to(".contact-jobs__fig", {
        yPercent: -16,
        ease: "none",
        scrollTrigger: {
          trigger: ".contact-jobs",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        ".contact-faqs__header .section-title, .contact-faqs__header .module-subtitle-title__content",
        { autoAlpha: 0, yPercent: 70, rotate: 3 },
        {
          autoAlpha: 1,
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.055,
          scrollTrigger: {
            trigger: ".contact-faqs",
            start: "top 76%",
          },
        },
      );

      gsap.fromTo(
        ".contact-faqs__fig",
        { autoAlpha: 0, y: 80, rotate: 2, clipPath: "inset(12% 0% 12% 0%)" },
        {
          autoAlpha: 1,
          y: 0,
          rotate: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".contact-faqs .grid",
            start: "top 84%",
          },
        },
      );

      gsap.fromTo(
        ".contact-faq",
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: ".contact-faqs__wrapper",
            start: "top 82%",
          },
        },
      );

      window.setTimeout(() => ScrollTrigger.refresh(), 0);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToContent = () => {
    document.getElementById("contact-details")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={rootRef} className="contact page-bg">
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="contact-hero__scroller">
          <div className="contact-hero__sticky grid">
            <figure className="contact-hero__bg">
              <img src={assets.images.contactHeroBackground} alt="" />
            </figure>

            <div className="contact-hero__wrapper">
              <div className="contact-hero__inner">
                <div className="contact-hero__title-wrapper">
                  <h2 className="section-title p7 ttu fw440">
                    <span className="fw300">/</span>Contact us
                  </h2>
                  <h1 id="contact-title" className="letter-L h1">
                    Let's talk
                  </h1>
                </div>

                <div className="contact-hero__details">
                  <h3 className="contact-hero__subtitle p7 ttu fw440 slash-light">
                    <em>/</em> General enquiries
                  </h3>
                  <div className="contact-hero__copy p1">
                    <p>
                      <a href="mailto:info@thelinestudio.com">info@thelinestudio.com</a>
                    </p>
                    <p>
                      <a href="tel:+442030020224">+44 (0)20 30020224</a>
                    </p>
                  </div>

                  <h3 className="contact-hero__subtitle p7 ttu fw440 slash-light">
                    <em>/</em> Address
                  </h3>
                  <div className="contact-hero__address p6">
                    {["The Line Animation Studio Ltd", "Studio 01, De Beauvoir Block", "92-96 De Beauvoir Road", "London N1 4EN"].map((line) => (
                      <a href={addressUrl} rel="noopener noreferrer" target="_blank" key={line}>
                        {line}
                      </a>
                    ))}
                  </div>

                  <button aria-label="Scroll to content" className="contact-hero__btn" type="button" onClick={scrollToContent}>
                    <DownArrowIcon />
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-hero__fg">
              <figure className="contact-hero__fg-fig">
                <img src={assets.images.contactHeroForeground} alt="" />
              </figure>
              <span className="acetate contact-hero__fg-inner" aria-hidden="true" />
              <div className="contact-hero__fg-inner contact-hero__fg-inner--content">
                <p className="p7 ttu fw440">The Studio</p>
                <p className="contact-hero__fg-meta p7 ttu fw440">DE BEAUVOIR BLOCK, N1 4EN</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-details page-bg" id="contact-details" aria-labelledby="contact-details-title">
        <SubtitleCopy subtitle="Reach Out">
          If you are excited to collaborate with THE LINE, feel totally free to get in touch. We'd love to chat about what
          you got cooking. Give us a bell or shoot us an email. The deets of the best person to get in touch with can be
          found below, and we'll be in touch as soon as we can.
        </SubtitleCopy>

        <div className="contact-details__list grid">
          {detailsItems.map((item) => (
            <div className="contact-details__list-item" key={item.title}>
              <figure className="contact-details__list-item-fig">
                <img src={item.asset} alt="" loading="lazy" />
              </figure>
              <h3 className="section-title p7 ttu fw440">
                <span className="fw300">/</span>
                {item.subtitle}
              </h3>
              <h4 className="contact-details__list-item-title h4 ttu">{item.title}</h4>
              <DetailList items={item.items} />
            </div>
          ))}
        </div>
      </section>

      <section className="contact-jobs" aria-labelledby="contact-jobs-title">
        <SectionHeading subtitle="Opportunities" title={<>Join <br />THE LINE</>} className="contact-jobs__header contact-jobs__header--no-jobs" />
        <span className="contact-jobs__dot dot" aria-hidden="true" />
        <p className="contact-jobs__meta ttu">London, England</p>
        <p id="contact-jobs-title" className="contact-jobs__list h4 fw470 gutters">
          We're currently not hiring, check back another time.
        </p>
        <figure className="contact-jobs__fig">
          <img src={assets.images.contactJobsBackground} alt="" loading="lazy" />
        </figure>
      </section>

      <section className="contact-faqs" aria-labelledby="contact-faqs-title">
        <SectionHeading subtitle="Ask Us" title="FAQs" className="contact-faqs__header" />

        <div className="grid">
          <figure className="contact-faqs__fig">
            <img src={assets.images.contactFaqs} alt="" loading="lazy" />
          </figure>
          <div className="contact-faqs__wrapper">
            {faqs.map((item, index) => (
              <FaqItem item={item} index={index} key={item.question} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactSections;
