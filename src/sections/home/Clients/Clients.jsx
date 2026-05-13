import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import assets from "../../../utils";
import "./Clients.scss";

const clients = [
  { label: "Gucci" },
  { label: "Riot Games", href: "https://www.riotgames.com/en", logo: assets.logos.riot },
  { label: "Mercedes-Benz" },
  { label: "Marvel", logo: assets.logos.marvel },
  { label: "Virgin" },
  { label: "Gorillaz" },
  { label: "Garena" },
  { label: "Mercedes-Benz", logo: assets.logos.mercedes },
  { label: "Doritos" },
  { label: "Estee Lauder" },
  { label: "Kenzo" },
  { label: "Unilever" },
  { label: "Vice" },
  { label: "Sanrio" },
  { label: "Freeview" },
  { label: "Blizzard", logo: assets.logos.blizzard },
  { label: "Honda" },
  { label: "Channel 4" },
  { label: "Ubisoft" },
  { label: "Honda", logo: assets.logos.honda },
  { label: "Azuki" },
];

const ClientItem = ({ client, isFirst }) => {
  const content = client.logo ? (
    <figure className="home-client__fig" aria-label={client.label}>
      <img src={client.logo} alt={client.label} />
    </figure>
  ) : (
    client.label
  );

  const wrapperClass = "home-client__wrapper";

  return (
    <li className="home-client">
      {!isFirst ? (
        <>
          <i>/</i>&nbsp;
        </>
      ) : null}
      {client.href ? (
        <a
          href={client.href}
          className={wrapperClass}
          target="_blank"
          rel="noreferrer"
          aria-label={`External link to ${client.label} website`}
        >
          {content}
        </a>
      ) : (
        <span className={wrapperClass}>{content}</span>
      )}
    </li>
  );
};

const Clients = () => {
  const sectionRef = useRef(null);
  const listRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const slashes = listRef.current.querySelectorAll("i");
      const wrappers = listRef.current.querySelectorAll(".home-client__wrapper");

      gsap.set([slashes, wrappers], { autoAlpha: 0, y: 12 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        })
        .to(slashes, {
          autoAlpha: 1,
          y: 0,
          duration: 0.25,
          ease: "power2.out",
          stagger: 0.035,
        })
        .to(
          wrappers,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            ease: "power2.out",
            stagger: 0.025,
          },
          0.08,
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="home-clients gutters" aria-labelledby="home-clients-title">
      <h2 id="home-clients-title" className="section-title p7 ttu fw440">
        <span className="fw300">/</span>
        Clients + Partners
      </h2>
      <ul ref={listRef} className="home-clients__list h3 slash-light">
        {clients.map((client, index) => (
          <ClientItem
            key={`${client.label}-${index}`}
            client={client}
            isFirst={index === 0}
          />
        ))}
      </ul>
    </section>
  );
};

export default Clients;
