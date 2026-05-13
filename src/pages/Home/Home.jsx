import Hero from "../../sections/home/Hero/Hero";
import Intro from "../../sections/home/Intro/Intro";
import FeaturedWork from "../../sections/home/FeaturedWork/FeaturedWork";
import AboutPreview from "../../sections/home/AboutPreview/AboutPreview";
import Clients from "../../sections/home/Clients/Clients";
import Reel from "../../sections/home/Reel/Reel";
import NewsPreview from "../../sections/home/NewsPreview/NewsPreview";
import "./Home.scss";

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Intro />
      <FeaturedWork />
      <AboutPreview />
      <Clients />
      <Reel />
      <NewsPreview />
    </div>
  );
};

export default Home;
