import { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import "./App.css";

import cover from "./assets/cover.jpg";

import sad1 from "./assets/sad-bubu-1.jpg";
import sad2 from "./assets/sad-bubu-2.jpg";
import sad3 from "./assets/sad-bubu-3.gif";

import happy1 from "./assets/happy-bubu-dudu-1.jpg";
import happy2 from "./assets/happy-bubu-dudu-2.png";

import vac1 from "./assets/bubu-dudu-on-vocation-1.jpg";
import vac2 from "./assets/bubu-dudu-on-vocation-2.jpg";
import vac3 from "./assets/bubu-dudu-on-vocation-3.gif";
import vac4 from "./assets/bubu-dudu-on-vocation-4.jpg";

import angry from "./assets/angry-bubu.gif";
import crying from "./assets/crying-dudu.gif";

type Position = {
  top: string;
  left: string;
};

const FLOAT_EMOJIS = ["💖", "💗", "💕", "💞", "❤️", "✨", "💖", "💗", "💕", "💞", "❤️", "💖", "💗", "✨", "💕", "💞"];

function App() {
  const [noClicks, setNoClicks] = useState<number>(0);
  const [yesClicked, setYesClicked] = useState<boolean>(false);
  const [position, setPosition] = useState<Position>({
    top: "0px",
    left: "0px",
  });

  const handleYes = () => {
    setYesClicked(true);
    confetti({
      particleCount: 200,
      spread: 160,
      startVelocity: 40,
      origin: { y: 0.6 },
      zIndex: 9999,
    });
  };

  const moveButton = () => {
    const maxX = window.innerWidth - 140;
    const maxY = window.innerHeight - 60;
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    setPosition({ left: `${x}px`, top: `${y}px` });
  };

  const handleNoClick = () => setNoClicks((prev) => prev + 1);

  const getNoText = () => {
    if (noClicks === 0) return "No 😤";
    if (noClicks === 1) return "Are you sure?";
    if (noClicks === 2) return "I think you clicked mistakenly";
    return "You can't make your wifey cry, you meant Yes right?";
  };

  const getReactionImages = (): string[] => {
    if (noClicks === 1) return [sad1];
    if (noClicks === 2) return [sad2, angry]; // side by side
    if (noClicks >= 3) return [sad3, crying]; // side by side
    return [];
  };

  const shouldFloat = noClicks >= 3;
  const isMobile = window.innerWidth < 768;

  const reactionImages = getReactionImages();

  const handleNoTouch = () => {
    if (shouldFloat) moveButton();
  };

  const floatingHearts = useMemo(() => {
    return FLOAT_EMOJIS.map((emoji, i) => ({
      emoji,
      left: `${(i * 7 + 3) % 94}%`,
      top: `${(i * 11 + 5) % 88}%`,
      anim: (i % 4) + 1,
      delay: (i * 0.7) % 5,
      size: 18 + (i % 4) * 4,
    }));
  }, []);

  if (yesClicked) {
    return (
      <div className="container sparkle-bg yes-view">
        <div className="floating-hearts-fullpage" aria-hidden>
          {floatingHearts.map((h, i) => (
            <span
              key={i}
              className={`floating-heart-item float-anim-${h.anim}`}
              style={{
                left: h.left,
                top: h.top,
                animationDelay: `${h.delay}s`,
                fontSize: `${h.size}px`,
              }}
            >
              {h.emoji}
            </span>
          ))}
        </div>
        <div className="yes-hearts" aria-hidden />
        <div className="yes-sparkle" aria-hidden />
        <div className="yes-content">
          <h1 className="title title-celebrate">
            Yayyyy! WOooooOOohhhoOOO! ✈️🏔️💖
          </h1>
          <img src={vac3} className="happy-top" alt="Bubu and Dudu happy" />
          <h2 className="subtitle subtitle-glow">
            Lets pack our bags hehe ^_^ Amir is best hubby ever 😍
            Idar Challiii mi Udarrr Challiii ^_^
          </h2>

          <div className="gallery">
            <img src={vac1} alt="Vacation 1" />
            <img src={vac2} alt="Vacation 2" />
            <img src={happy1} alt="Vacation 3" />
            <img src={vac4} alt="Vacation 4" />
            <img src={happy2} alt="Happy Bubu Dudu" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container sparkle-bg">
      <div className="floating-hearts-fullpage" aria-hidden>
        {floatingHearts.map((h, i) => (
          <span
            key={i}
            className={`floating-heart-item float-anim-${h.anim}`}
            style={{
              left: h.left,
              top: h.top,
              animationDelay: `${h.delay}s`,
              fontSize: `${h.size}px`,
            }}
          >
            {h.emoji}
          </span>
        ))}
      </div>

      <img src={cover} className="hero" />
      <h1 className="title">
        Amir 💖 ^_^, will you take me to the North and out of the country for a
        trip?
      </h1>

      {reactionImages.length > 0 && (
        <div className="reaction-container">
          {reactionImages.map((img, idx) => (
            <img key={idx} src={img} className="reaction" />
          ))}
        </div>
      )}

      <div className="buttons">
        <button className="yes" onClick={handleYes}>
          Yes 💖
        </button>

        <button
          className="no"
          onClick={handleNoClick}
          onMouseEnter={shouldFloat && !isMobile ? moveButton : undefined}
          onTouchStart={shouldFloat ? handleNoTouch : undefined}
          style={{
            position: shouldFloat ? "fixed" : "relative",
            top: shouldFloat ? position.top : "0px",
            left: shouldFloat ? position.left : "0px",
          }}
        >
          {getNoText()}
        </button>
      </div>
    </div>
  );
}

export default App;
