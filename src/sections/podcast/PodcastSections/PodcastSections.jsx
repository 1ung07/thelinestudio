import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCursor } from "../../../components/CustomCursor/CustomCursor";
import assets from "../../../utils";
import "./PodcastSections.scss";

const seasons = [
  {
    title: "SEASON 1",
    episodes: [
      ["Animade", "1:05:49", "https://soundcloud.com/the-pegbar-and-grill/animade", "https://www.datocms-assets.com/136821/1728041670-animade.jpeg", "https://www.datocms-assets.com/136821/1722352126-episode-1-animade-15sec.mp3"],
      ["Alex Grigg", "1:25:36", "https://soundcloud.com/the-pegbar-and-grill/alex-grigg", "https://www.datocms-assets.com/136821/1728040435-alex-grigg.jpg", "https://www.datocms-assets.com/136821/1724340908-episode-2-alex-grigg-20sec.mp3"],
      ["Ant Blade", "1:07:41", "https://soundcloud.com/the-pegbar-and-grill/episode-3-ant-blades", "https://www.datocms-assets.com/136821/1728040435-ant-blades.jpg", "https://www.datocms-assets.com/136821/1724340935-episode-3-ant-blades-20sec.mp3"],
      ["Aya Suzuki", "2:58:37", "https://soundcloud.com/the-pegbar-and-grill/episode-4-aya-suzuki", "https://www.datocms-assets.com/136821/1728040505-aya-suzuki.jpeg", "https://www.datocms-assets.com/136821/1724340946-episode-4-aya-suzuki-15sec.mp3"],
      ["Michael Schlingmann", "1:29:19", "https://soundcloud.com/the-pegbar-and-grill/episode-5-michael-schlingmann", "https://www.datocms-assets.com/136821/1728040435-michael-schlingmann.jpeg", "https://www.datocms-assets.com/136821/1724340956-episode-5-michael-schlingmann-25sec.mp3"],
      ["Shynola", "1:29:50", "https://soundcloud.com/the-pegbar-and-grill/episode-6-shynola", "https://www.datocms-assets.com/136821/1728040436-shynola.jpg", "https://www.datocms-assets.com/136821/1724340967-episode-6-shynola-20sec.mp3"],
      ["James Hatley and Oliver Hamilton", "1:10:40", "https://soundcloud.com/the-pegbar-and-grill/episode-7-james-hatley-and-oliver-hamilton", "https://www.datocms-assets.com/136821/1728040436-oliver_hamilton.jpeg", "https://www.datocms-assets.com/136821/1724340979-episode-7-james-hatley-and-oliver-hamilton-20sec.mp3"],
      ["Ken Wong", "1:13:06", "https://soundcloud.com/the-pegbar-and-grill/episode-8-ken-wong", "https://www.datocms-assets.com/136821/1728040435-ken_wong.jpeg", "https://www.datocms-assets.com/136821/1724340989-episode-8-ken-wong-15sec.mp3"],
      ["Peter Dodd", "1:45:29", "https://soundcloud.com/the-pegbar-and-grill/episode-9-peter-dodd", "https://www.datocms-assets.com/136821/1728040435-peter-dodd.jpg", "https://www.datocms-assets.com/136821/1724341001-episode-9-peter-dodd-15sec.mp3"],
      ["Sarah Gomes Harris & Benjamin Cook", "1:17:40", "https://soundcloud.com/the-pegbar-and-grill/sarah-and-ben", "https://www.datocms-assets.com/136821/1728041692-benjamincook-sarahgomesharris.jpg", "https://www.datocms-assets.com/136821/1724341010-episode-10-sarah-gomes-harris-benjamin-cook-20sec.mp3"],
      ["Stephen Vuillemin", "50:18", "https://soundcloud.com/the-pegbar-and-grill/episode-11-stephen-vuillemin", "https://www.datocms-assets.com/136821/1728040645-stephen-vuillemin.jpg", "https://www.datocms-assets.com/136821/1724341020-episode-11-stephen-vuillemin-15sec.mp3"],
      ["Guillame Cassuto", "2:09:13", "https://soundcloud.com/the-pegbar-and-grill/episode-12-guillame-cassuto", "https://www.datocms-assets.com/136821/1728040435-guillame-cassuto.jpg", "https://www.datocms-assets.com/136821/1724341029-episode-12-guillaume-cassuto-20sec.mp3"],
      ["Moth Collective", "1:08:24", "https://soundcloud.com/the-pegbar-and-grill/episode-13-moth-collective", "https://www.datocms-assets.com/136821/1728040435-moth-collective.jpg", "https://www.datocms-assets.com/136821/1724341039-episode-13-moth-collective-20sec.mp3"],
      ["Mikey Please", "1:15:09", "https://soundcloud.com/the-pegbar-and-grill/episode-14-mikey-please", "https://www.datocms-assets.com/136821/1728040435-mikey_please.jpg", "https://www.datocms-assets.com/136821/1724341048-episode-14-mikey-please-20sec.mp3"],
    ],
  },
  {
    title: "SEASON 2",
    episodes: [
      ["Robert Valley", "1:47:52", "https://soundcloud.com/the-pegbar-and-grill/s2-episode-1-robert-valley", "https://www.datocms-assets.com/136821/1725297735-robertvalley.jpg", "https://www.datocms-assets.com/136821/1724341302-s2-episode-1-robert-valley-20sec.mp3"],
      ["Peter Millard", "1:17:28", "https://soundcloud.com/the-pegbar-and-grill/series-1-episode-2-peter-millard", "https://www.datocms-assets.com/136821/1725297689-peter_millard.jpg", "https://www.datocms-assets.com/136821/1724341311-s2-episode-2-peter-millard-20sec.mp3"],
      ["Malika Favre", "1:34:24", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-3-malika-favre", "https://www.datocms-assets.com/136821/1727280495-screenshot-2024-09-25-at-17-02-44.jpg", "https://www.datocms-assets.com/136821/1724341332-s2-episode-3-malika-favre-20sec.mp3"],
      ["Lesean Thomas Part 1", "1:19:54", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-4-lesean-thomas-pt1", "https://www.datocms-assets.com/136821/1725297665-leseanthomas2.webp", "https://www.datocms-assets.com/136821/1724341343-s2-episode-4-lesean-thomas-1-20sec.mp3"],
      ["Lesean Thomas Part 2", "0:59:23", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-4-lesean-thomas-pt2", "https://www.datocms-assets.com/136821/1725297650-leseanthomas.webp", "https://www.datocms-assets.com/136821/1724341352-s2-episode-4-lesean-thomas-2-20sec.mp3"],
      ["Tuna Bora", "2:02:25", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-5-tuna-bora", "https://www.datocms-assets.com/136821/1727280575-tuna-bora.jpg", "https://www.datocms-assets.com/136821/1724341362-s2-episode-5-tuna-bora-15-sec.mp3"],
      ["Iain Gardner", "1:53:29", "https://soundcloud.com/the-pegbar-and-grill/iain-gardner", "https://www.datocms-assets.com/136821/1727280893-3586a2c0-feb2-412e-8a14-efc825134061.jpg", "https://www.datocms-assets.com/136821/1724341375-s2-episode-6-iain-gardner-17sec.mp3"],
      ["Michael Dudock De Wit", "2:16:20", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-7-michael-dudock-de-wit", "https://www.datocms-assets.com/136821/1725297603-michael_dudock_de_wit.jpg", "https://www.datocms-assets.com/136821/1724341392-s2-episode-7-michael-de-witt-20-sec.mp3"],
      ["Neil Boyle", "1:54:02", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-8-neil-boyle", "https://www.datocms-assets.com/136821/1725297594-neil-boyle-headshot-scaled.jpg", "https://www.datocms-assets.com/136821/1724341406-s2-episode-8-neil-boyle-20sec.mp3"],
      ["Grant Orchard", "1:10:44", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-9-grant-orchard", "https://www.datocms-assets.com/136821/1725297584-grant-orchard.jpeg", "https://www.datocms-assets.com/136821/1724341417-s2-episode-9-grant-orchard-15-sec.mp3"],
      ["Ben Bocquelet", "2:06:10", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-10-ben-bocquelet", "https://www.datocms-assets.com/136821/1725297569-ben_bocquelet-img_0340.jpeg", "https://www.datocms-assets.com/136821/1724341425-s2-episode-10-ben-bocquelet-15-sec.mp3"],
      ["Jonathan Topf", "1:46:09", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-11-jonathan-topf", "https://www.datocms-assets.com/136821/1725297542-jonathan-topf.webp", "https://www.datocms-assets.com/136821/1724341435-s2-episode-11-jonathan-topf-20sec.mp3"],
      ["Blue Zoo", "1:52:21", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-12-blue-zoo", "https://www.datocms-assets.com/136821/1725297529-blue_zoo_founders.jpg", "https://www.datocms-assets.com/136821/1724341444-s2-episode-12-blue-zoo-15-sec.mp3"],
      ["BXFTYS Audio", "1:26:47", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-13-bxfys-audio", "https://www.datocms-assets.com/136821/1725297519-bxfts-audio.jpg", "https://www.datocms-assets.com/136821/1724341453-s2-episode-13-bxftys-20-sec.mp3"],
      ["FX Goby", "1:21:50", "https://soundcloud.com/the-pegbar-and-grill/series-2-episode-14-fx-goby", "https://www.datocms-assets.com/136821/1725297502-fx-goby.jpg", "https://www.datocms-assets.com/136821/1724341470-s2-episode-14-fx-goby-20-sec.mp3"],
    ],
  },
  {
    title: "SEASON 3",
    episodes: [
      ["Alberto Mielgo", "1:55:49", "https://soundcloud.com/the-pegbar-and-grill/the-pegbar-and-grill-podcast-with-alberto-mielgo", "https://www.datocms-assets.com/136821/1725297480-alberto-mielgo.jpg", "https://www.datocms-assets.com/136821/1724341482-s2-episode-15-alberto-mielgo-18-sec.mp3"],
      ["Will Anderson & Ainslie Henderson", "2:11:58", "https://soundcloud.com/the-pegbar-and-grill/the-pegbar-and-grill-podcast-with-will-anderson-ainslie-henderson", "https://www.datocms-assets.com/136821/1725297490-will-anderson-ainslie-henderson.jpg", "https://www.datocms-assets.com/136821/1722352126-episode-1-animade-15sec.mp3"],
    ],
  },
];

const totalEpisodes = seasons.reduce((total, season) => total + season.episodes.length, 0);

const ArrowIcon = ({ className = "arrow-link__svg" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 19" className={className} aria-hidden="true">
    <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
  </svg>
);

const SoundEqualizer = ({ isPlaying, onClick }) => (
  <span className="sound-equalizer">
    <button className="sound-equalizer__btn p7 ttu fw440" type="button" onClick={onClick}>
      <svg className="sound-equalizer__btn-svg" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 6 7" aria-hidden="true">
        <path d={isPlaying ? "M0 0h2v7H0zM4 0h2v7H4z" : "M0 0v7l6-3.5z"} />
      </svg>
      <span>{isPlaying ? "Stop" : "Preview"}</span>
    </button>
    <span className="sound-equalizer__wrapper" aria-hidden="true">
      {[0.35, 0.7, 1, 0.55, 0.85, 0.45, 0.95, 0.6, 0.3, 0.75, 0.5, 0.9, 0.4, 0.8, 0.58, 0.68].map((scale, index) => (
        <span className="sound-equalizer__bar" style={{ transform: `scaleY(${isPlaying ? scale : 0})` }} key={index} />
      ))}
    </span>
  </span>
);

const PodcastEpisode = ({
  episode,
  number,
  formattedId,
  highlightIndex,
  playingId,
  onPreview,
  onCursorEnter,
  onCursorLeave,
  onHighlightEnter,
  onHighlightLeave,
}) => {
  const [title, duration, externalLink, thumbnail, sound] = episode;
  const isPlaying = playingId === `${externalLink}-${number}`;

  return (
    <li
      className={`podcast-list-item${isPlaying ? " podcast-list-item--playing" : ""}`}
      onMouseEnter={() => {
        onHighlightEnter(highlightIndex);
        onCursorEnter(thumbnail);
      }}
      onMouseLeave={() => {
        onHighlightLeave();
        onCursorLeave();
      }}
    >
      <a className="podcast-list-item__link p1 ttu fw440" href={externalLink} rel="noopener noreferrer" target="_blank">
        <span className="podcast-list-item__label podcast-list-item__id">{formattedId}</span>
        <span className="podcast-list-item__label">{title}</span>
        <span className="podcast-list-item__label podcast-list-item__duration-wrapper">
          <span className={`podcast-list-item__duration${sound ? " podcast-list-item__duration--has-eq" : ""}`}>{duration}</span>
        </span>
      </a>

      <div
        className="podcast-list-item__sound-wrapper"
      >
        <SoundEqualizer isPlaying={isPlaying} onClick={() => onPreview(`${externalLink}-${number}`, sound)} />
      </div>
    </li>
  );
};

const PodcastList = ({ season, seasonIndex, playingId, onPreview, onCursorEnter, onCursorLeave }) => {
  const highlightRef = useRef(null);
  const displayEpisodes = season.episodes
    .map((episode, index) => ({
      episode,
      episodeNumber: index + 1,
    }))
    .reverse();
  const seasonNumber = String(seasonIndex + 1).padStart(2, "0");

  const moveHighlight = (index) => {
    if (!highlightRef.current) return;
    gsap.set(highlightRef.current, { yPercent: 100 * index });
  };

  const blinkHighlight = () => {
    if (!highlightRef.current) return;

    gsap
      .timeline()
      .set(highlightRef.current, { opacity: 1 })
      .set(highlightRef.current, { opacity: 0 }, 0.08)
      .set(highlightRef.current, { opacity: 1 }, 0.18);
  };

  return (
    <div className="podcast-list">
      <h3 className="section-title p7 ttu fw440">
        <span className="fw300">/</span>
        {season.title}
      </h3>
      <div className="podcast-list__wrapper p1">
        <ul className="podcast-list__inner">
          {displayEpisodes.map(({ episode, episodeNumber }, index) => (
            <PodcastEpisode
              episode={episode}
              key={`${season.title}-${episode[0]}`}
              number={episodeNumber}
              formattedId={`S${seasonNumber}.E${episodeNumber}`}
              highlightIndex={index}
              playingId={playingId}
              onPreview={(id, sound) => {
                blinkHighlight();
                onPreview(id, sound);
              }}
              onCursorEnter={onCursorEnter}
              onCursorLeave={onCursorLeave}
              onHighlightEnter={moveHighlight}
              onHighlightLeave={() => moveHighlight(-1)}
            />
          ))}
        </ul>
        <span ref={highlightRef} aria-hidden="true" className="podcast-list__highlight">
          <ArrowIcon className="podcast-list__highlight-svg" />
        </span>
      </div>
    </div>
  );
};

const PodcastSections = () => {
  const rootRef = useRef(null);
  const audioRef = useRef(null);
  const [playingId, setPlayingId] = useState("");
  const { showCursor, hideCursor } = useCursor();

  useEffect(() => {
    return () => {
      hideCursor();
      audioRef.current?.pause();
    };
  }, [hideCursor]);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(".podcast-hero__fig", { opacity: 1 });

      gsap
        .timeline({ delay: 0.45 })
        .fromTo(
          ".podcast-hero__title, .podcast-hero__copy, .podcast-hero__cta",
          { autoAlpha: 0, y: 48 },
          { autoAlpha: 1, y: 0, duration: 0.85, ease: "power4.out", stagger: 0.08 },
          0,
        )
        .fromTo(
          ".podcast-hero__fig",
          { xPercent: 120, yPercent: 50, rotate: 40 },
          { xPercent: 0, yPercent: 0, rotate: 0, duration: 0.8, clearProps: "transform", ease: "power4.out" },
          0.35,
        );

      gsap.set(".podcast-episodes__fig-wrapper", { opacity: 1 });

      const episodesIntro = gsap.timeline({
        delay: 0.5,
        onComplete: () => {
          gsap.fromTo(
            ".podcast-episodes__fig-inner",
            { yPercent: 20, xPercent: 10, rotate: -2 },
            {
              yPercent: 50,
              xPercent: 0,
              rotate: -4,
              ease: "none",
              scrollTrigger: {
                trigger: ".podcast-episodes__fig-wrapper",
                start: "clamp(top 90%)",
                end: "clamp(bottom top)",
                scrub: 0.5,
              },
            },
          );
        },
      });

      episodesIntro
        .fromTo(
          ".podcast-episodes__fig",
          { rotate: 12, yPercent: 100, transformOrigin: "top left" },
          {
            rotate: 0,
            yPercent: 0,
            duration: 1.2,
            clearProps: "transform,transformOrigin",
            ease: "expo.out",
          },
          0,
        )
        .fromTo(
          ".podcast-episodes__fig-inner",
          { yPercent: 100 },
          {
            yPercent: 20,
            xPercent: 10,
            rotate: -2,
            duration: 1,
            clearProps: "all",
            ease: "expo.out",
          },
          0.2,
        );

      gsap.fromTo(
        ".podcast-episodes .section-title, .podcast-episodes .module-subtitle-title__content",
        { autoAlpha: 0, yPercent: 70, rotate: 3 },
        {
          autoAlpha: 1,
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.055,
          scrollTrigger: {
            trigger: ".podcast-episodes .module-subtitle-title",
            start: "top 78%",
          },
        },
      );

      gsap.utils.toArray(".podcast-list").forEach((list) => {
        gsap.fromTo(
          list.querySelector(".section-title"),
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: list,
              start: "top 82%",
            },
          },
        );

        gsap.fromTo(
          list.querySelectorAll(".podcast-list-item"),
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "power3.out",
            stagger: 0.025,
            scrollTrigger: {
              trigger: list,
              start: "top 78%",
            },
          },
        );
      });

      window.setTimeout(() => ScrollTrigger.refresh(), 0);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handlePreview = (id, sound) => {
    if (!sound) return;

    if (audioRef.current && playingId === id) {
      audioRef.current.pause();
      audioRef.current = null;
      setPlayingId("");
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(sound);
    audioRef.current = audio;
    setPlayingId(id);
    audio.addEventListener("ended", () => setPlayingId(""));
    audio.play().catch(() => setPlayingId(""));
  };

  const showEpisodeCursor = (thumbnail) => {
    showCursor({ image: thumbnail });
  };

  return (
    <div ref={rootRef} className="podcast page-bg">
      <section className="podcast-hero gutters" aria-labelledby="podcast-title">
        <h1 id="podcast-title" className="podcast-hero__title slash-light">
          The Pegbar <br />&amp; Grill
        </h1>
        <p className="podcast-hero__copy p5 fw440">
          Happy Hour at The Pegbar and Grill Podcast is an excuse for Tim McCourt and Sam Taylor to talk to some of their
          favourite filmmakers and animation creators in the business. All while having a drink or two or three.
        </p>
        <div className="podcast-hero__cta">
          <a href="https://soundcloud.com/the-pegbar-and-grill" className="arrow-link--full-length arrow-link p1 fw440" rel="noopener noreferrer" target="_blank">
            <ArrowIcon className="arrow-link__svg arrow-link__svg--clone" />
            <span className="arrow-link__label">Listen</span>
            <ArrowIcon className="arrow-link__svg arrow-link__svg--main" />
          </a>
        </div>
        <figure className="podcast-hero__fig">
          <img src={assets.images.podcastHero} alt="" />
        </figure>
      </section>

      <section className="podcast-episodes" aria-labelledby="podcast-episodes-title">
        <div className="podcast-episodes__fig-gutters gutters">
          <div className="podcast-episodes__fig-wrapper">
            <figure className="podcast-episodes__fig">
              <img src={assets.images.podcastEpisodesHero} alt="" />
            </figure>
            <span aria-hidden="true" className="acetate podcast-episodes__fig-inner" />
            <div className="podcast-episodes__fig-inner podcast-episodes__fig-inner--content p6 ttu">
              <p>THE PEGBAR &amp; GRILL PODCAST</p>
              <p className="podcast-episodes__meta">
                <span className="podcast-episodes__meta-dot" />
                {totalEpisodes} Episodes
              </p>
              <ArrowIcon />
            </div>
          </div>
        </div>

        <div className="module-subtitle-title gutters">
          <h2 className="section-title p7 ttu fw440">
            <span className="fw300">/</span>Archives
          </h2>
          <h3 id="podcast-episodes-title" className="module-subtitle-title__content h1 slash-light">
            Episodes
          </h3>
        </div>

        <div className="podcast-episodes__wrapper gutters">
          {seasons.map((season, seasonIndex) => (
            <PodcastList
              season={season}
              seasonIndex={seasonIndex}
              key={season.title}
              playingId={playingId}
              onPreview={handlePreview}
              onCursorEnter={showEpisodeCursor}
              onCursorLeave={hideCursor}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default PodcastSections;
