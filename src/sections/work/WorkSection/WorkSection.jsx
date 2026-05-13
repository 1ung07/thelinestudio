import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCursor } from "../../../components/CustomCursor/CustomCursor";
import assets from "../../../utils";
import "./WorkSection.scss";

const workProjects = [
  {
    slug: "jade-shadows-constellations",
    title: "Jade Shadows: Constellations",
    date: "2026",
    director: "THE LINE",
    tags: ["Branded"],
    duration: "2.30",
    image: assets.images.filmStillSh570,
  },
  {
    slug: "gorillaz-the-mountain-the-mooncave-and-the-sad-god",
    title: "The Mountain",
    date: "2026",
    director: "Max Taylor / Tim McCourt",
    tags: ["Branded"],
    duration: "8.00",
    image: assets.images.gorillazMountainHero,
    video: assets.videos.featuredMountain,
  },
  {
    slug: "itv",
    title: "I'm A Celebrity... South Africa!",
    date: "2026",
    director: "JuanPe Arroyo",
    tags: ["Branded"],
    duration: "1.00",
    image: assets.images.itvFilmStill,
  },
  {
    slug: "spirit-blossom-beyond",
    title: "Here, Tomorrow",
    date: "2025",
    director: "Sam Taylor",
    tags: ["Branded", "Anime"],
    duration: "03:08",
    image: assets.images.riotBlossomsStill,
    video: assets.videos.featuredSpiritBlossom,
  },
  {
    slug: "hades-ii-launch-trailer",
    title: "Hades II / Launch Trailer",
    date: "2025",
    director: "Louve Sarfati Karnas",
    tags: ["Branded"],
    duration: "2.36",
    image: assets.images.caYunaraTemple,
  },
  {
    slug: "transformers",
    title: "Overwatch 2 x Transformers",
    date: "2024",
    director: "Wesley Louis",
    tags: ["Branded"],
    duration: "1:22",
    image: assets.images.overwatchTransformersStill,
  },
  {
    slug: "hero-marvel-snap",
    title: "Marvel Snap / Hero",
    date: "2022",
    director: "Max Taylor",
    tags: ["Branded"],
    duration: "2:49",
    image: assets.images.marvelSnapHero,
    video: assets.videos.featuredMarvelSnap,
  },
  {
    slug: "cowboy-bebop",
    title: "Cowboy Bebop",
    date: "2024",
    director: "Wesley Louis",
    tags: ["Branded", "Anime"],
    duration: "1:34",
    image: "https://www.datocms-assets.com/136821/1724258092-bebop.jpg",
  },
  {
    slug: "azuki",
    title: "Azuki Elementals",
    date: "2023",
    director: "Wesley Louis",
    tags: ["Branded", "Anime"],
    duration: "1:15",
    image: "https://www.datocms-assets.com/136821/1724083284-highresstills_thelineanimation_azukielementals_09.jpeg",
  },
  {
    slug: "chobani",
    title: "Chobani / Dear Alice",
    date: "2021",
    director: "Bjorn Erik-Aschim",
    tags: ["Branded"],
    duration: "01:00",
    image: "https://www.datocms-assets.com/136821/1725022593-stills_chobani_dear_alice_props_2d_animation_02.jpg",
  },
  {
    slug: "battle-aces",
    title: "Battle Aces",
    date: "2024",
    director: "Louve Sarfati Karnas",
    tags: ["Branded"],
    duration: "2:01",
    image: "https://www.datocms-assets.com/136821/1721666362-battle-aces.jpg",
  },
  {
    slug: "gorillaz-song-machine",
    title: "Gorillaz / Song Machine",
    date: "2020",
    director: "Tim McCourt",
    tags: ["Movie Video"],
    duration: "04:19",
    image: "https://www.datocms-assets.com/136821/1725649961-gorillaz_songmachine.jpg",
  },
  {
    slug: "channel4-ident-2023",
    title: "Channel 4",
    date: "2023",
    director: "Tim McCourt",
    tags: ["Commercial"],
    duration: "0:30",
    image: "https://www.datocms-assets.com/136821/1724407892-channel4_theline_highresstills_01.jpg",
  },
  {
    slug: "super-turbo-atomic-ninja-rabbit",
    title: "Super Turbo Atomic Ninja Rabbit",
    date: "2024",
    director: "Wesley Louis",
    tags: ["Entertainment", "Film"],
    duration: "Short",
    image: "https://www.datocms-assets.com/136821/1725378741-ninja_rabbit_90s_stanr_banner_01.jpg",
  },
  {
    slug: "estee-lauder",
    title: "Estee Lauder",
    date: "2019",
    director: "Wesley Louis",
    tags: ["Commercial"],
    duration: "0:30",
    image: assets.images.blossomsConcept,
  },
  {
    slug: "wargroove",
    title: "Wargroove",
    date: "2018",
    director: "Wesley Louis",
    tags: ["Branded", "Anime"],
    duration: "00:51",
    image: "https://www.datocms-assets.com/136821/1725464163-wargroove-5.jpg",
  },
];

const extraWorkProjects = [
  {"slug":"godiva-100-years-of-memories","title":"Godiva: 100 Years of Memories","date":"2026","director":"Sam Taylor","tags":["Branded"],"duration":"1.11","image":"https://www.datocms-assets.com/136821/1776864021-god3.jpg"},
  {"slug":"touchland","title":"Touchland","date":"2026","director":"THE LINE","tags":["Branded"],"duration":"0.17","image":"https://www.datocms-assets.com/136821/1770739575-touchland-still-theline.jpg"},
  {"slug":"buzz-chickson-the-hype-heads-intro","title":"Buzz Chickson & The Hype Heads Intro","date":"2026","director":"THE LINE","tags":["Entertainment"],"duration":"Series","image":"https://www.datocms-assets.com/136821/1770221434-buzz_grade_grain_00001.jpg"},
  {"slug":"zigma","title":"Zigma","date":"2025","director":"Antoine Perez","tags":["Branded"],"duration":"1.31","image":"https://www.datocms-assets.com/136821/1760092037-cof.jpg"},
  {"slug":"gorillaz","title":"Gorillaz / Humility","date":"2018","director":"Tim McCourt","tags":["Branded"],"duration":"03:21","image":"https://www.datocms-assets.com/136821/1724759156-gorillaz_humility_animationstudiolondon_05.jpg"},
  {"slug":"delivery-at-dawn","title":"Delivery At Dawn","date":"2024","director":"Bjorn Erik-Aschim","tags":["Branded"],"duration":"1:18","image":"https://www.datocms-assets.com/136821/1723212534-vlcsnap-2024-03-01-10h19m42s508.jpg"},
  {"slug":"acura-type-s","title":"Acura Chiaki's Journey / Type S","date":"2021","director":"Sam Taylor","tags":["Branded"],"duration":"4 Episodes","image":"https://www.datocms-assets.com/136821/1724414601-screenshots_theline_types_chiaki-s_journey_i_19.jpg"},
  {"slug":"bayc-teaser-trailer","title":"BAYC Teaser Trailer","date":"2025","director":"Wesley Louis","tags":["Branded"],"duration":"0.47","image":"https://www.datocms-assets.com/136821/1761311101-bayc-film-still.jpeg"},
  {"slug":"bump-superbrawl","title":"Bump! Superbrawl","date":"2025","director":"Louve Sarfati Karnas","tags":["Branded"],"duration":"1:20","image":"https://www.datocms-assets.com/136821/1736786831-superbrawl_stillframe_animation.jpg"},
  {"slug":"tempting-fortune","title":"Tempting Fortune / Channel 4","date":"2025","director":"Kwok Fung Lam","tags":["Branded"],"duration":"0.40","image":"https://www.datocms-assets.com/136821/1740758338-ignasi-paint-the-line-animation.jpg"},
  {"slug":"the-hex-warframe-1999-animated-prologue","title":" The Hex / Warframe: 1999","date":"2024","director":"Venla Linna","tags":["Branded"],"duration":"1:39","image":"https://www.datocms-assets.com/136821/1733420412-amir_warframe1999_theline_anime_still.jpeg"},
  {"slug":"monsters-we-make","title":"Monsters We Make ","date":"2024","director":"Wesley Louis","tags":["Branded"],"duration":"1.09","image":"https://www.datocms-assets.com/136821/1734611358-monsterswemake.jpeg"},
  {"slug":"amaroandwalden","title":"Amaro & Walden / Joyride","date":"2015","director":"Tim McCourt","tags":["Entertainment"],"duration":"01:50","image":"https://www.datocms-assets.com/136821/1724864951-animation_agency_amaro-walden_stills_06.jpg"},
  {"slug":"marvel-snap-2","title":"Marvel Snap / Go Wide or Go Home","date":"2023","director":"Tim McCourt","tags":["Branded"],"duration":"1:00","image":"https://www.datocms-assets.com/136821/1724238000-marvelsnap_pclaunch_filmstills_06.jpg"},
  {"slug":"the-mighty-grand-piton","title":"The Mighty Grand Piton","date":"2019","director":"Wesley Louis","tags":["Entertainment"],"duration":"IN DEVELOPMENT","image":"https://www.datocms-assets.com/136821/1724856183-grandpiton_thelineanimation.jpg"},
  {"slug":"valorant","title":"Valorant / Die For You","date":"2021","director":"Wesley Louis","tags":["Branded"],"duration":"03:32","image":"https://www.datocms-assets.com/136821/1724943552-champions_tla27102021_still_1-min_00014.jpg"},
  {"slug":"izzo","title":"Izzo","date":"2020","director":"Wesley Louis","tags":["Branded"],"duration":"0:25","image":"https://www.datocms-assets.com/136821/1724429119-izzo_still_04.jpg"},
  {"slug":"acura-type-s-season-2","title":"Acura / Chiaki's Journey Part 2","date":"2023","director":"JuanPe Arroyo","tags":["Branded"],"duration":"4 Episodes","image":"https://www.datocms-assets.com/136821/1724254893-acura_types_chiaki-s_journey_ii_highresstills_theline_07.jpg"},
  {"slug":"the-great-british-bake-off-2023","title":"The Great British Bake Off 2023","date":"2023","director":"JuanPe Arroyo","tags":["Branded"],"duration":"01:30","image":"https://www.datocms-assets.com/136821/1724315350-the_great_british_bake_off_highresstills_thelineanimation_03.jpg"},
  {"slug":"hypervoltaic-chronicles","title":"Hypervoltaic Chronicles","date":"2023","director":"Louve Sarfati Karnas","tags":["Branded"],"duration":"01:02","image":"https://www.datocms-assets.com/136821/1724752705-stillframe_animationstudiolondon_hypervoltaic-chronicles_06.jpg"},
  {"slug":"lilnasx-star-walkin","title":"Lil Nas X / Star Walkin'","date":"2022","director":"Wesley Louis","tags":["Branded"],"duration":"03:34","image":"https://www.datocms-assets.com/136821/1724429428-animationstudiolondon_lil_nas_x-star-walkin-stillframe_02.jpg"},
  {"slug":"acura-type-s-prototype","title":"Acura / Integra Type S HRC","date":"2024","director":"JuanPe Arroyo","tags":["Branded"],"duration":"00:30","image":"https://www.datocms-assets.com/136821/1724317819-filmstills_chiaki-s_journey_iii_acura_integra_types_hrc_prototype-06.jpg"},
  {"slug":"heavenly-vessel","title":"Heavenly Vessel","date":"2023","director":"Venla Linna","tags":["Entertainment"],"duration":"2:01","image":"https://www.datocms-assets.com/136821/1724412709-heavenly-vessel-from-film-06.jpg"},
  {"slug":"hellokitty","title":"Hello Kitty / Sanrio","date":"2019","director":"Tim McCourt","tags":["Branded"],"duration":"01:00","image":"https://www.datocms-assets.com/136821/1725644501-vlcsnap-2024-09-06-18h39m24s073-1.jpg"},
  {"slug":"red-carpet-rampage","title":"Red Carpet Rampage","date":"2016","director":"Bjorn Erik-Aschim","tags":["Entertainment"],"duration":"Game Play","image":"https://www.datocms-assets.com/136821/1724924652-rcr_leo_thelineanimation.jpg"},
  {"slug":"venture","title":"Venture's Adventures / Overwatch 2","date":"2024","director":"JuanPe Arroyo","tags":["Branded"],"duration":"0:37","image":"https://www.datocms-assets.com/136821/1724255743-overwatch2_venture_still04.jpg"},
  {"slug":"league-of-legends-giants","title":"Giants / League of Legends ","date":"2019","director":"Wesley Louis","tags":["Branded"],"duration":"3:18","image":"https://www.datocms-assets.com/136821/1724921722-truedamage_leagueoflegends_thelineanimationstudio.jpg"},
  {"slug":"rise-with-wagmi","title":"10KTF / Rise with Wagmi","date":"2022","director":"Sam Taylor","tags":["Branded"],"duration":"0:43","image":"https://www.datocms-assets.com/136821/1724406072-wagmi_bg_exp_styleframe.jpg"},
  {"slug":"league-of-legends-worlds-2020","title":"Worlds 2020 / League of Legends","date":"2020","director":"Tim McCourt","tags":["Branded"],"duration":"3:46","image":"https://www.datocms-assets.com/136821/1724859302-sr-0004_wmv20_sriracha_edit_4k_3840x2160_exr_3702.jpeg"},
  {"slug":"supervive","title":"Supervive","date":"2024","director":"Sam Taylor","tags":["Branded"],"duration":"2:46","image":"https://www.datocms-assets.com/136821/1724337935-screenshots_theline_supervive_08.jpg"},
  {"slug":"10ktf-the-kaijus-problem","title":"10KTF / The Kaiju's Problem","date":"2023","director":"Bjorn Erik-Aschim","tags":["Branded"],"duration":"2:03","image":"https://www.datocms-assets.com/136821/1724942630-10ktf_still_03.jpg"},
  {"slug":"gucci","title":"GUCCI SS2018","date":"2018","director":"Bjorn Erik-Aschim","tags":["Branded"],"duration":"3:26","image":"https://www.datocms-assets.com/136821/1725024048-line_animation_gucci_bosch.jpeg"},
  {"slug":"kenzo","title":"Kenzo / The Great Race","date":"2019","director":"Sam Taylor","tags":["Branded"],"duration":"00:40","image":"https://www.datocms-assets.com/136821/1724334612-kenzo.jpg"},
  {"slug":"starknet","title":"Starknet","date":"2024","director":"Max Taylor","tags":["Branded"],"duration":"0:35","image":"https://www.datocms-assets.com/136821/1724249876-stills_starknet_thelineanimation_04.jpg"},
  {"slug":"theline-experiments","title":"The Line Experiments","date":"2022","director":"Antoine Perez","tags":["Entertainment"],"duration":"0:35","image":"https://www.datocms-assets.com/136821/1725031431-line_aniamtion_experiment_3d_animation_blender.jpg"},
  {"slug":"heroes-of-the-storm","title":"Heroes of the storm","date":"2018","director":"Wesley Louis","tags":["Branded"],"duration":"01:50","image":"https://www.datocms-assets.com/136821/1725463788-hereos_of_the_storm_still-1.jpg"},
  {"slug":"wallflowers","title":"Wallflowers","date":"2014","director":"Bjorn Erik-Aschim","tags":["Entertainment"],"duration":"01:05","image":"https://www.datocms-assets.com/136821/1725548785-wallflowers_edit-00131-1.jpg"},
  {"slug":"mercedes-benz","title":"Mercedes Maybach","date":"2021","director":"Sam Taylor","tags":["Branded"],"duration":"0:40","image":"https://www.datocms-assets.com/136821/1725028011-london_animation_studio_benz.jpg"},
  {"slug":"sessions-diana-rgm","title":"Sessions / Diana Riot Games Music","date":"2021","director":"Bjorn Erik-Aschim","tags":["Branded"],"duration":"walk through the woods","image":"https://www.datocms-assets.com/136821/1725461152-rgm_beats_2_stills_16-9_002.jpeg"},
  {"slug":"doritos-collisons","title":"Doritos Collisions","date":"2018","director":"Max Taylor","tags":["Branded"],"duration":"00:20","image":"https://www.datocms-assets.com/136821/1725645166-vlcsnap-2024-09-06-18h51m01s356.jpg"},
  {"slug":"nickelodeon-vines","title":"Nickelodeon Vines","date":"2016","director":"Wesley Louis","tags":["Branded"],"duration":"Nickelodeon Vines","image":"https://www.datocms-assets.com/136821/1725290615-nick_vines_arnold_03.jpg"},
  {"slug":"viceland-grace-neutral","title":"Viceland","date":"2018","director":"Wesley Louis","tags":["Branded"],"duration":"Viceland","image":"https://www.datocms-assets.com/136821/1725465499-grace_anime.jpg"},
  {"slug":"buzz-chickson-xmascruisin","title":"Buzz Chickson Christmas Cruisin'","date":"2023","director":"Tim McCourt","tags":["Entertainment"],"duration":"@buzzchickson","image":"https://www.datocms-assets.com/136821/1725454638-buzz_01.jpg"},
  {"slug":"tbs-idents","title":"TBS Idents","date":"2016","director":"Tim McCourt","tags":["Branded"],"duration":"00:46","image":"https://www.datocms-assets.com/136821/1725464590-vlcsnap-2018-05-01-15h18m45s417.jpg"},
  {"slug":"sessions-star-guardian","title":"Sessions / Star Guardian Taliyah","date":"2022","director":"Bjorn Erik-Aschim","tags":["Branded"],"duration":"1:34:36","image":"https://www.datocms-assets.com/136821/1725357232-animation_studios_london_beats3_stills_v08.jpg"},
  {"slug":"virgin-media-9-58-seconds","title":"9.58 Seconds/ Virgin Media","date":"2016","director":"Wesley Louis","tags":["Branded"],"duration":"9.58 Seconds","image":"https://www.datocms-assets.com/136821/1724399239-virgin_media_bolt.jpg"},
  {"slug":"cosy-anime-fireplace","title":"Cosy Anime fireplace","date":"2023","director":"Tim McCourt","tags":["Entertainment"],"duration":"8:00:00","image":"https://www.datocms-assets.com/136821/1725365024-cozy-anime_yulelog_still_01.jpg"},
  {"slug":"vipps-santas-workshop","title":"Vipps / Santa's Workshop","date":"2016","director":"Wesley Louis","tags":["Branded"],"duration":"01:00","image":"https://www.datocms-assets.com/136821/1724342991-vipps_01.jpg"},
  {"slug":"birchall","title":"Birchall Tea","date":"2017","director":"Bjorn Erik-Aschim","tags":["Branded"],"duration":"01:19","image":"https://www.datocms-assets.com/136821/1725444623-birchall_greentea.jpg"},
  {"slug":"amaro-walden","title":"Amaro & Walden","date":"","director":"Tim McCourt","tags":["Entertainment"],"duration":"Just do 1","image":"https://www.datocms-assets.com/136821/1724864959-animation_agency_amaro-walden_stills_08.jpg"},
  {"slug":"the-mighty-grand-piton-feature","title":"The Mighty Grand Piton","date":"","director":"THE LINE","tags":["Entertainment"],"duration":"","image":"https://www.datocms-assets.com/136821/1724856183-grandpiton_thelineanimation.jpg"},
  {"slug":"unilever-every-u-does-good","title":"Unilever / Every U Does Good","date":"2018","director":"Sam Taylor","tags":["Branded"],"duration":"01:00","image":"https://www.datocms-assets.com/136821/1725453042-unilever_06_nologo.jpg"},
  {"slug":"frsh-wrld","title":"FRSH WRLD","date":"","director":"THE LINE","tags":["Entertainment"],"duration":"","image":"https://www.datocms-assets.com/136821/1725026446-frshwrld_styleframe.jpg"},
  {"slug":"cargo","title":"Cargo","date":"","director":"Max van der Merwe","tags":["Entertainment"],"duration":"Games","image":"https://www.datocms-assets.com/136821/1725025196-cargo_styleframe_theline.jpg"},
  {"slug":"deaths-of-peck","title":"Deaths of Peck","date":"","director":"THE LINE","tags":["Entertainment"],"duration":"","image":"https://www.datocms-assets.com/136821/1725026791-peck_styleframe.jpg"},
  {"slug":"scary-animals","title":"Scary Animals","date":"2018","director":"Sam Taylor","tags":["Entertainment"],"duration":"00:30","image":"https://www.datocms-assets.com/136821/1725291667-scary_animals_thumbnail_low.jpg"},
  {"slug":"campaign-we-get-you","title":"Campaign Magazine","date":"2015","director":"Tim McCourt","tags":["Branded"],"duration":"01:28","image":"https://www.datocms-assets.com/136821/1725297398-campaign_mag_01.jpg"},
  {"slug":"discord-anime-lunar-new-year","title":"Discord / Anime & Lunar New Year","date":"2025","director":"JuanPe Arroyo","tags":["Branded"],"duration":"Lunar NY","image":"https://www.datocms-assets.com/136821/1741254973-discord-anime.jpg"},
  {"slug":"hsbc-charged-up","title":"HSBC / Charged up","date":"2016","director":"Wesley Louis","tags":["Branded"],"duration":"00:30","image":"https://www.datocms-assets.com/136821/1725445508-hsbc_thumbnail_lowres.jpg"},
  {"slug":"porter-robinson-easy","title":"Porter Robinson / Easy","date":"2013","director":"Wesley Louis","tags":["Branded"],"duration":"3:33","image":"https://www.datocms-assets.com/136821/1725294354-easy_thumbnail_02.jpg"},
  {"slug":"freeview-set-yourself-free","title":"Freeview / Set yourself free","date":"2016","director":"Bjorn Erik-Aschim","tags":["Branded"],"duration":"2:00","image":"https://www.datocms-assets.com/136821/1725649513-thumb.jpg"},
  {"slug":"freefire","title":"All In / Free Fire","date":"2021","director":"Sam Taylor","tags":["Branded"],"duration":"02:45","image":"https://www.datocms-assets.com/136821/1725294493-all-in-free-fire_screenshot_04.jpg"},
  {"slug":"everything-i-can-see-from-here","title":"Everything I Can See From Here","date":"2013","director":"Bjorn Erik-Aschim","tags":["Entertainment"],"duration":"6:57","image":"https://www.datocms-assets.com/136821/1725357617-alien_scifi_animation_eicsfh_still_01.jpg"},
  {"slug":"mavrello-ballovic","title":"Mavrello Ballovic","date":"2021","director":"Tim McCourt","tags":["Branded"],"duration":"7eps","image":"https://www.datocms-assets.com/136821/1725375657-mcx_mavrello_animation_3d_02.jpg"},
  {"slug":"ciclope","title":"Ciclope","date":"2016","director":"Bjorn Erik-Aschim","tags":["Branded"],"duration":"3.22","image":"https://www.datocms-assets.com/136821/1728036101-ciclope_still_thelineanimation.jpg"},
  {"slug":"sessions-vi-riot-games-music","title":"Sessions / VI Riot Games Music","date":"2021","director":"Venla Linna","tags":["Branded"],"duration":"1:37:51","image":"https://www.datocms-assets.com/136821/1728038288-riotmusic-sessions-animationstill.jpeg"},
  {"slug":"buzz-chickson-the-hype-heads","title":"Buzz Chickson & The Hype Heads","date":"","director":"THE LINE","tags":["Entertainment"],"duration":"","image":"https://www.datocms-assets.com/136821/1730821743-buzz_grade_grain_00001.jpg"},
  {"slug":"roomies","title":"Roomies","date":"","director":"THE LINE","tags":["Entertainment"],"duration":"","image":"https://www.datocms-assets.com/136821/1733844774-rusty_theline_entertainment.jpg"},
  {"slug":"buzz-chickson-and-the-hype-heads","title":"Buzz Chickson & The Hype Heads","date":"","director":"THE LINE","tags":["Entertainment"],"duration":"","image":"https://www.datocms-assets.com/136821/1730821743-buzz_grade_grain_00001.jpg"},
];

const allWorkProjects = [...workProjects, ...extraWorkProjects];

const filterLabels = ["Everything", "Entertainment", "Movie Video", "Film", "Commercial", "Branded", "Anime"];
const layoutPattern = [5, 4, 3, 3, 3, 9, 4, 5, 3, 3, 3, 9];

const formatTags = (tags) => tags.join(" / ");
const getFilterLabel = (label) => (label === "Everything" ? "All" : label);

const WorkMedia = ({ project }) => {
  if (project.video) {
    return (
      <video poster={project.image} autoPlay muted loop playsInline>
        <source src={project.video} type="video/mp4" />
      </video>
    );
  }

  return <img src={project.image} alt="" loading="lazy" />;
};

const WorkMetaTop = ({ project }) => {
  return (
    <div className="work-item-meta-top p6 ttu">
      <span className="work-item-meta-top__item">
        <span className="dot dot--12 dot--red dot--filled" />
        <span className="work-item-meta-top__red">&nbsp;{project.duration}</span>
      </span>
      <span className="work-item-meta-top__item slash-light">
        <span className="work-item-meta-top__slash">/</span>
        <span className="work-item-meta-top__tag">&nbsp;{project.date}</span>
      </span>
      <span className="work-item-meta-top__item work-item-meta-top__item--tags slash-light">
        <span className="work-item-meta-top__slash">/</span>
        <span className="work-item-meta-top__tag">&nbsp;{formatTags(project.tags)}</span>
      </span>
    </div>
  );
};

const WorkGrid = ({ projects, gridRef, onMediaEnter, onMediaLeave }) => {
  return (
    <section className="work-grid" aria-label="Work grid">
      <ul ref={gridRef} className="work-grid__wrapper grid">
        {projects.map((project, index) => (
          <li
            className={`work-grid-item work-grid-item--col-${layoutPattern[index % layoutPattern.length]}`}
            key={project.slug}
          >
            <Link to={`/work/${project.slug}`} className="work-grid-item__link">
              <WorkMetaTop project={project} />
              <figure
                className="work-grid-item__fig bg-loading"
                onMouseEnter={() => onMediaEnter(project)}
                onMouseLeave={onMediaLeave}
              >
                <WorkMedia project={project} />
              </figure>
              <div className="work-item-meta-bot">
                <h2 className="work-item-meta-bot__title p1 ttu slash-light">{project.title}</h2>
                <p className="work-item-meta-bot__excerpt p6">{project.director}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

const WorkList = ({ projects, listRef, onItemEnter, onItemLeave }) => {
  return (
    <section ref={listRef} className="work-list work-list--visible" aria-label="Work list">
      <h1 className="work-list__title h1 fw470 slash-light">Work</h1>
      <div className="work-list__container">
        <div className="work-list-header gutters">
          <span className="work-list-header__date">Year</span>
          <span className="work-list-header__title">Title</span>
          <span className="work-list-header__director">Director</span>
          <span className="work-list-header__tags">Tags</span>
        </div>
        <ul className="work-list__wrapper">
          {projects.map((project) => (
            <li className="work-list-item" key={project.slug}>
              <Link
                to={`/work/${project.slug}`}
                className="work-list-item__link p1 ttu gutters"
                onMouseEnter={() => onItemEnter(project)}
                onMouseLeave={onItemLeave}
              >
                <span className="work-list-item__date">{project.date}</span>
                <span className="work-list-item__title slash-light">{project.title}</span>
                <span className="work-list-item__director slash-light">{project.director}</span>
                <span className="work-list-item__tags slash-light">{formatTags(project.tags)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const WorkSection = () => {
  const { showCursor, hideCursor } = useCursor();
  const sectionRef = useRef(null);
  const filtersRef = useRef(null);
  const filtersListRef = useRef(null);
  const gridRef = useRef(null);
  const listRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("Everything");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [layout, setLayout] = useState("grid");
  const [areControlsVisible, setAreControlsVisible] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "Everything") return allWorkProjects;
    return allWorkProjects.filter((project) => project.tags.includes(activeFilter));
  }, [activeFilter]);

  const filterCount = (label) => {
    if (label === "Everything") return allWorkProjects.length;
    return allWorkProjects.filter((project) => project.tags.includes(label)).length;
  };

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setAreControlsVisible(true);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const controlsTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top-=200",
        endTrigger: ".footer",
        end: "top bottom",
        onEnter: () => setAreControlsVisible(true),
        onLeaveBack: () => setAreControlsVisible(false),
        onEnterBack: () => setAreControlsVisible(true),
        onLeave: () => setAreControlsVisible(false),
      });

      return () => controlsTrigger.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      if (layout === "grid" && gridRef.current) {
        const items = gsap.utils.toArray(".work-grid-item", gridRef.current);

        gsap.set(items, { autoAlpha: 0, y: 84, rotate: 3, transformOrigin: "top right" });
        gsap.set(".work-grid-item__fig img, .work-grid-item__fig video", { scale: 1.12 });

        ScrollTrigger.batch(items, {
          start: "top 85%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              rotate: 0,
              duration: 0.9,
              ease: "power4.out",
              stagger: 0.08,
            });
          },
        });

        items.forEach((item) => {
          const media = item.querySelector(".work-grid-item__fig img, .work-grid-item__fig video");
          if (!media) return;

          gsap.to(media, {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      }

      if (layout === "list" && listRef.current) {
        const title = listRef.current.querySelector(".work-list__title");
        const header = listRef.current.querySelector(".work-list-header");
        const items = gsap.utils.toArray(".work-list-item", listRef.current);

        gsap.fromTo(
          [title, header, ...items],
          { autoAlpha: 0, y: 42 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.035,
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 75%",
            },
          },
        );
      }

      window.setTimeout(() => ScrollTrigger.refresh(), 0);
    }, sectionRef);

    return () => ctx.revert();
  }, [layout, activeFilter, filteredProjects.length]);

  useEffect(() => {
    return () => hideCursor();
  }, [hideCursor]);

  useEffect(() => {
    if (!isFiltersOpen || !filtersListRef.current) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const filters = gsap.utils.toArray(".work-filter", filtersListRef.current);

      gsap.fromTo(
        filters,
        { autoAlpha: 0, yPercent: 55, rotate: 5 },
        {
          autoAlpha: 1,
          yPercent: 0,
          rotate: 0,
          duration: 0.7,
          ease: "power4.out",
          stagger: 0.035,
        },
      );
    }, filtersRef);

    return () => ctx.revert();
  }, [isFiltersOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showCaseStudyCursor = () => {
    showCursor({ label: "View case study", hasRotation: true });
  };

  const showListCursor = (project) => {
    showCursor({ image: project.image });
  };

  return (
    <section ref={sectionRef} className={`work ${layout === "list" ? "work--list-open" : ""}${isFiltersOpen ? " work--filters-open" : ""}`}>
      <div ref={filtersRef} className={`work-filters${isFiltersOpen ? " work-filters--visible" : ""}`}>
        <button
          className="work-filters__toggle h1 fw470"
          type="button"
          aria-expanded={isFiltersOpen}
          onClick={() => setIsFiltersOpen((current) => !current)}
        >
          {getFilterLabel(activeFilter)}
          <span className="work-filter__count p3">
            <span>[</span>
            {String(filterCount(activeFilter)).padStart(2, "0")}
            <span>]</span>
          </span>
          <span className="work-filter__arrow" aria-hidden="true" />
        </button>

        {isFiltersOpen && (
          <div className="work-filters__list-wrapper">
            <ul ref={filtersListRef} className="work-filters__list slash-light">
              {filterLabels.map((label, index) => (
                <li className="work-filter" key={label}>
                  <button
                    className={`work-filter__btn h1 fw470${activeFilter === label ? " is-active" : ""}`}
                    type="button"
                    onClick={() => {
                      setActiveFilter(label);
                      setIsFiltersOpen(false);
                    }}
                  >
                    {getFilterLabel(label)}
                    <span className="work-filter__count p3">
                      <span>[</span>
                      {String(filterCount(label)).padStart(2, "0")}
                      <span>]</span>
                    </span>
                  </button>
                  {index < filterLabels.length - 1 ? <i className="work-filter__slash h1">/</i> : null}
                </li>
              ))}
            </ul>
            <button
              className="button-close p1 fw470"
              type="button"
              onClick={() => setIsFiltersOpen(false)}
            >
              <span className="dot dot--12 dot--filled" />
              &nbsp;Close
            </button>
          </div>
        )}
      </div>

      {isFiltersOpen ? <span aria-hidden="true" className="work-filters-acetate acetate" /> : null}

      <div className={`work-layout-toggle${areControlsVisible ? " work-layout-toggle--visible" : ""} slash-light`}>
        <button
          className={`button-pill${layout === "grid" ? " button-pill--active" : ""}`}
          type="button"
          onClick={() => setLayout("grid")}
        >
          Grid
        </button>
        <button
          className={`button-pill button-pill--list${layout === "list" ? " button-pill--active" : ""}`}
          type="button"
          onClick={() => setLayout("list")}
        >
          List
        </button>
      </div>

      <div className={`work-reset${activeFilter !== "Everything" ? " work-reset--visible" : ""}`}>
        <button className="button-pill" type="button" onClick={() => setActiveFilter("Everything")}>
          Reset
        </button>
      </div>

      <div className={`work-back-to-top${areControlsVisible ? " work-back-to-top--visible" : ""}`}>
        <button className="button-pill" type="button" onClick={scrollToTop}>
          Top
        </button>
      </div>

      {layout === "grid" ? (
        <WorkGrid
          projects={filteredProjects}
          gridRef={gridRef}
          onMediaEnter={showCaseStudyCursor}
          onMediaLeave={hideCursor}
        />
      ) : (
        <WorkList
          projects={filteredProjects}
          listRef={listRef}
          onItemEnter={showListCursor}
          onItemLeave={hideCursor}
        />
      )}
    </section>
  );
};

export default WorkSection;
