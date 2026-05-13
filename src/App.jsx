import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { BrowserRouter, useLocation, useNavigate, useRoutes } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { CursorProvider } from "./components/CustomCursor/CustomCursor";
import Home from "./pages/Home/Home";
import Work from "./pages/Work/Work";
import Entertainment from "./pages/Entertainment/Entertainment";
import About from "./pages/About/About";
import Blog from "./pages/Blog/Blog";
import Podcast from "./pages/Podcast/Podcast";
import Contact from "./pages/Contact/Contact";
import Shop from "./pages/Shop/Shop";

gsap.registerPlugin(ScrollTrigger);

const getPath = (routeLocation) =>
  `${routeLocation.pathname}${routeLocation.search}${routeLocation.hash}`;

const createLeavingMarkup = (container) => {
  const clone = container.cloneNode(true);

  clone.querySelectorAll("video").forEach((video) => {
    const poster = video.getAttribute("poster");

    if (poster) {
      const image = document.createElement("img");
      image.className = `${video.className} route-media-placeholder`;
      image.src = poster;
      image.alt = "";
      video.replaceWith(image);
      return;
    }

    const placeholder = document.createElement("div");
    placeholder.className = `${video.className} route-media-placeholder route-media-placeholder--blank`;
    video.replaceWith(placeholder);
  });

  clone.querySelectorAll("audio").forEach((audio) => {
    audio.remove();
  });

  return clone.innerHTML;
};

const RouteLayer = ({ frameRef, className, children }) => {
  return (
    <div ref={frameRef} className={className}>
      {children}
      <Footer />
    </div>
  );
};

const AppShell = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { pathname } = location;
  const overlayRef = useRef(null);
  const routeStageRef = useRef(null);
  const enteringFrameRef = useRef(null);
  const leavingFrameRef = useRef(null);
  const coverTlRef = useRef(null);
  const transitionTlRef = useRef(null);
  const transitionTargetRef = useRef("");
  const capturedScrollYRef = useRef(0);
  const hasMountedRef = useRef(false);
  const [leavingMarkup, setLeavingMarkup] = useState("");
  const [isPageTransitioning, setIsPageTransitioning] = useState(false);
  const currentPath = getPath(location);
  const isTargetRouteActive = Boolean(transitionTargetRef.current) && currentPath === transitionTargetRef.current;
  const currentRoute = useRoutes(
    [
      { path: "/", element: <Home /> },
      { path: "/work", element: <Work /> },
      { path: "/work/:slug", element: <Work /> },
      { path: "/entertainment", element: <Entertainment /> },
      { path: "/about", element: <About /> },
      { path: "/blog", element: <Blog /> },
      { path: "/blog/:slug", element: <Blog /> },
      { path: "/podcast", element: <Podcast /> },
      { path: "/contact", element: <Contact /> },
      { path: "/shop", element: <Shop /> },
      { path: "*", element: <Home /> },
    ],
    location,
  );

  const setLenisState = (shouldPause) => {
    const lenis = window.__theLineLenis;

    if (!lenis) return;

    if (shouldPause) {
      lenis.stop();
      return;
    }

    lenis.start();
  };

  useEffect(() => {
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 0);

    return () => window.clearTimeout(refresh);
  }, [pathname]);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const stage = routeStageRef.current;
    const enteringFrame = enteringFrameRef.current;
    const leavingFrame = leavingFrameRef.current;

    if (!overlay || !stage) return undefined;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(overlay, { autoAlpha: 0 });
      return undefined;
    }

    if (!isPageTransitioning || !transitionTargetRef.current) {
      return undefined;
    }

    if (!leavingFrame) {
      transitionTargetRef.current = "";
      setIsPageTransitioning(false);
      setLeavingMarkup("");
      setLenisState(false);
      return undefined;
    }

    const viewportHeight = window.innerHeight;
    coverTlRef.current?.kill();
    transitionTlRef.current?.kill();
    gsap.killTweensOf([overlay, enteringFrame, leavingFrame]);

    gsap.set(leavingFrame, {
      force3D: true,
      left: 0,
      position: "fixed",
      top: -capturedScrollYRef.current,
      transformOrigin: "center top",
      visibility: "visible",
      width: "100%",
      willChange: "transform",
      zIndex: 100,
    });
    if (!isTargetRouteActive) {
      const currentFrame = enteringFrameRef.current;
      const stageHeight = Math.max(currentFrame?.offsetHeight ?? 0, leavingFrame.scrollHeight, viewportHeight);

      stage.style.height = `${stageHeight}px`;
      gsap.set(overlay, { autoAlpha: 0 });
      gsap.set(leavingFrame, {
        rotation: 0,
        y: 0,
      });

      const coverTl = gsap.timeline({
        defaults: { overwrite: true },
        onComplete: () => {
          coverTlRef.current = null;
          window.scrollTo(0, 0);
          navigate(transitionTargetRef.current);
        },
      });

      coverTl.to(
        overlay,
        {
          autoAlpha: 1,
          duration: 0.14,
          ease: "none",
        },
        0,
      );

      coverTlRef.current = coverTl;

      return () => {
        coverTl.kill();
      };
    }

    if (!enteringFrame) {
      transitionTargetRef.current = "";
      setIsPageTransitioning(false);
      setLeavingMarkup("");
      setLenisState(false);
      return undefined;
    }

    const stageHeight = Math.max(enteringFrame.offsetHeight, leavingFrame.scrollHeight, viewportHeight);

    stage.style.height = `${stageHeight}px`;
    gsap.set(overlay, { autoAlpha: 1 });
    gsap.set(enteringFrame, {
      force3D: true,
      left: 0,
      position: "fixed",
      top: 0,
      transformOrigin: "top right",
      visibility: "visible",
      width: "100%",
      willChange: "transform",
      xPercent: -10,
      y: viewportHeight * 1.05,
      zIndex: 200,
      rotation: -4,
    });

    const tl = gsap.timeline({
      defaults: { overwrite: true },
      onComplete: () => {
        transitionTlRef.current = null;
        transitionTargetRef.current = "";
        setIsPageTransitioning(false);
        setLeavingMarkup("");
        setLenisState(false);
        gsap.set([enteringFrame, leavingFrame], {
          clearProps:
            "force3D,left,position,top,transformOrigin,visibility,width,willChange,xPercent,y,zIndex,rotation,transform",
        });
        stage.style.height = "";
        window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          ScrollTrigger.update();
        });
      },
    });

    tl.to(
      enteringFrame,
      {
        duration: 0.8,
        ease: "power3.out",
        xPercent: 0,
        y: 0,
        rotation: 0,
      },
      0,
    );

    tl.to(
      leavingFrame,
      {
        duration: 0.78,
        ease: "power3.inOut",
        rotation: 4,
        y: -(viewportHeight * 0.25),
      },
      0.02,
    );

    tl.to(
      overlay,
      {
        autoAlpha: 0,
        duration: 0.6,
        ease: "none",
      },
      0.18,
    );

    transitionTlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, [currentPath, isPageTransitioning, isTargetRouteActive, navigate]);

  useEffect(() => {
    const startPageTransition = (nextPath) => {
      if (transitionTargetRef.current || nextPath === currentPath) return;

      const currentFrame = enteringFrameRef.current;

      if (!currentFrame) {
        navigate(nextPath);
        return;
      }

      capturedScrollYRef.current = window.scrollY;
      currentFrame.querySelectorAll("video, audio").forEach((media) => {
        media.pause();
      });
      transitionTargetRef.current = nextPath;
      flushSync(() => {
        setLeavingMarkup(createLeavingMarkup(currentFrame));
        setIsPageTransitioning(true);
      });
      currentFrame.style.visibility = "hidden";
      setLenisState(true);
    };

    const handleDocumentClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return;

      const nextUrl = new URL(anchor.href, window.location.href);
      const currentUrl = new URL(window.location.href);

      if (nextUrl.origin !== currentUrl.origin) return;
      if (nextUrl.pathname === currentUrl.pathname && nextUrl.search === currentUrl.search && nextUrl.hash) return;

      const nextPath = `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`;
      const activePath = `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`;

      if (nextPath === activePath) return;

      event.preventDefault();
      startPageTransition(nextPath);
    };

    document.addEventListener("click", handleDocumentClick, true);

    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, [currentPath, navigate]);

  const routeClass = pathname.startsWith("/work")
    ? "route-work"
    : pathname.startsWith("/entertainment")
      ? "route-entertainment"
      : pathname.startsWith("/about")
        ? "route-about"
        : pathname.startsWith("/blog")
          ? "route-blog"
          : pathname.startsWith("/podcast")
            ? "route-podcast"
            : pathname.startsWith("/contact")
              ? "route-contact"
              : pathname.startsWith("/shop")
                ? "route-shop"
                : "route-index";

  return (
    <main className={`${routeClass}${isPageTransitioning ? " app-shell--transitioning" : ""}`}>
      <Header />
      <div ref={routeStageRef} className="route-stage">
        {isPageTransitioning && leavingMarkup ? (
          <div
            ref={leavingFrameRef}
            aria-hidden="true"
            className="route-frame route-frame--ghost"
            dangerouslySetInnerHTML={{ __html: leavingMarkup }}
          />
        ) : null}
        <RouteLayer
          key={currentPath}
          frameRef={enteringFrameRef}
          className={`route-frame ${
            isPageTransitioning && isTargetRouteActive ? "route-frame--entering" : "route-frame--current"
          }`}
        >
          {currentRoute}
        </RouteLayer>
      </div>
      <div
        ref={overlayRef}
        aria-hidden="true"
        className={`transition-overlay${isPageTransitioning ? " transition-overlay--active" : ""}`}
      />
    </main>
  );
};

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    window.__theLineLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete window.__theLineLenis;
    };
  }, []);

  return (
    <BrowserRouter>
      <CursorProvider>
        <AppShell />
      </CursorProvider>
    </BrowserRouter>
  );
};

export default App;
