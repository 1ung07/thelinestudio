import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import "./CustomCursor.scss";

const CursorContext = createContext({
  showCursor: () => {},
  hideCursor: () => {},
});

export const useCursor = () => useContext(CursorContext);

const CursorFollower = ({ cursor }) => {
  const cursorRef = useRef(null);
  const positionRef = useRef({
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0,
  });

  useEffect(() => {
    const setTarget = (event) => {
      positionRef.current.targetX = event.clientX;
      positionRef.current.targetY = event.clientY;
    };

    const tick = () => {
      const node = cursorRef.current;
      if (!node) return;

      const position = positionRef.current;
      position.currentX += (position.targetX - position.currentX) * 0.1;
      position.currentY += (position.targetY - position.currentY) * 0.1;

      gsap.set(node, {
        x: position.currentX,
        y: position.currentY,
        rotation: cursor.hasRotation ? gsap.utils.mapRange(0, window.innerWidth, -30, 30, position.targetX) : 0,
        force3D: true,
      });
    };

    window.addEventListener("mousemove", setTarget);
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("mousemove", setTarget);
      gsap.ticker.remove(tick);
    };
  }, [cursor.hasRotation]);

  return (
    <div
      ref={cursorRef}
      className={`cursor${cursor.visible ? " cursor--visible" : ""}${cursor.image ? " cursor--image" : ""}`}
      aria-hidden="true"
    >
      {cursor.label ? (
        <p className={`cursor-label slash-light p7 ttu fw440${cursor.visible ? " cursor-label--visible" : ""}`}>
          {cursor.label}
        </p>
      ) : null}

      {cursor.image ? (
        <div className="work-list__thumbnails">
          <figure className="work-list__thumbnails-fig bg-loading">
            <img src={cursor.image} alt="" />
          </figure>
        </div>
      ) : null}
    </div>
  );
};

export const CursorProvider = ({ children }) => {
  const [cursor, setCursor] = useState({
    visible: false,
    label: "",
    image: "",
    hasRotation: false,
  });

  const showCursor = useCallback(({ label = "", image = "", hasRotation = false } = {}) => {
    setCursor({
      visible: true,
      label,
      image,
      hasRotation,
    });
  }, []);

  const hideCursor = useCallback(() => {
    setCursor((current) => ({
      ...current,
      visible: false,
      hasRotation: false,
    }));
  }, []);

  const value = useMemo(() => ({ showCursor, hideCursor }), [showCursor, hideCursor]);

  return (
    <CursorContext.Provider value={value}>
      {children}
      <CursorFollower cursor={cursor} />
    </CursorContext.Provider>
  );
};
