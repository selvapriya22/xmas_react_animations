import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X, ArrowUp, ChevronDown, Heart } from "lucide-react";
import "./App.css";
import DancingSnowman from "./DancingSnowman";
import tree1 from "./assets/tree1.png";
import tree from "./assets/tree.png";
import snowman from "./assets/snowman.jpg";
import globe from "./assets/globe.jpg";
import village from "./assets/village.jpg";
import countdown from "./assets/countdown.jpg";
import san from "./assets/san.png";
import tree2 from "./assets/tree.jpg";
import santa from "./assets/santa.png";
import celebration from "./assets/celebration.jpg";
import christmasSong from "./assets/christmas-song.mp3";

const snowflakes = Array.from({ length: 65 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 10,
  duration: 5 + Math.random() * 9,
  size: 4 + Math.random() * 8,
}));

const wishes = [
  {
    title: "A Wish of Happiness",
    message:
      "May your Christmas be filled with laughter, love and endless happiness!",
    icon: "💝",
  },

  {
    title: "A Wish of Magic",
    message: "May every little moment become a beautiful Christmas memory.",
    icon: "✨",
  },

  {
    title: "A Wish of Dreams",
    message: "May all your dreams sparkle like the Christmas stars.",
    icon: "🌟",
  },

  {
    title: "A Wish of Love",
    message: "Sending warmth, kindness and lots of love this Christmas!",
    icon: "❤️",
  },

  {
    title: "A Wish of Peace",
    message: "May your home be filled with peace and beautiful moments.",
    icon: "🕊️",
  },

  {
    title: "A Wish of Surprises",
    message: "May life surprise you with wonderful things every day!",
    icon: "🎁",
  },
];

const villageWishes = [
  {
    icon: "🎁",
    title: "A Gift of Joy",
    message: "A surprise gift is waiting for you under the tree!",
  },
  {
    icon: "⭐",
    title: "A Wishing Star",
    message: "Make a wish — the Christmas star is listening.",
  },
  {
    icon: "❄️",
    title: "A Snowflake Wish",
    message: "Every snowflake carries a tiny dream. Catch one!",
  },
  {
    icon: "🔔",
    title: "A Silver Bell",
    message: "Ring the bell and let the magic echo through the village.",
  },
  {
    icon: "🍬",
    title: "A Sweet Treat",
    message: "A candy cane with your name on it — sweet and magical!",
  },
  {
    icon: "🎄",
    title: "A Little Tree",
    message: "Plant kindness and watch it grow into something beautiful.",
  },
  {
    icon: "🧸",
    title: "A Cozy Friend",
    message: "A warm hug and a teddy bear to keep you company.",
  },
  {
    icon: "🕊️",
    title: "A Wish of Peace",
    message: "May peace and calm fill every corner of your world.",
  },
  {
    icon: "✨",
    title: "A Spark of Magic",
    message: "You just caught a spark of Christmas magic!",
  },
  {
    icon: "❤️",
    title: "A Heart Full of Love",
    message: "Someone out there is sending you all their love.",
  },
];

function Snowfall() {
  return (
    <div className="snow-layer">
      {snowflakes.map((snow) => (
        <span
          key={snow.id}
          className="snowflake"
          style={{
            left: `${snow.left}%`,
            animationDelay: `${snow.delay}s`,
            animationDuration: `${snow.duration}s`,
            width: snow.size,
            height: snow.size,
          }}
        />
      ))}
    </div>
  );
}

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((previous) => {
        if (previous >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(previous + 2, 100);
      });
    }, 55);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(onComplete, 1000);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      className="loading"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1 }}
    >
      <Snowfall />

      <motion.div
        className="loading-content"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.div
          className="loading-tree"
          animate={{ rotate: [-4, 4, -4], scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <img width={300} src={tree1} alt="tree" />
        </motion.div>

        <div className="loading-logo">CHRISTMAS MAGIC</div>
        <h1>Welcome to Wonderland</h1>
        <p>Sprinkling some Christmas magic...</p>

        <div className="loading-bar">
          <motion.div animate={{ width: `${progress}%` }} />
        </div>

        <span>{progress}%</span>
      </motion.div>
    </motion.div>
  );
}

function Countdown() {
  const calculate = () => {
    const now = new Date();

    let christmas = new Date(now.getFullYear(), 11, 25);

    if (now >= christmas) {
      christmas = new Date(now.getFullYear() + 1, 11, 25);
    }

    const diff = christmas - now;

    return [
      ["Days", Math.floor(diff / 86400000)],
      ["Hours", Math.floor((diff / 3600000) % 24)],
      ["Minutes", Math.floor((diff / 60000) % 60)],
      ["Seconds", Math.floor((diff / 1000) % 60)],
    ];
  };

  const [time, setTime] = useState(calculate);

  useEffect(() => {
    const timer = setInterval(() => setTime(calculate()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown">
      {time.map(([name, value]) => (
        <motion.div
          key={name}
          className="countdown-number"
          whileHover={{ scale: 1.12, rotate: 3 }}
        >
          <AnimatePresence mode="wait">
            <motion.strong
              key={value}
              initial={{
                rotateX: 90,
                opacity: 0,
                y: 15,
              }}
              animate={{
                rotateX: 0,
                opacity: 1,
                y: 0,
              }}
              exit={{
                rotateX: -90,
                opacity: 0,
                y: -15,
              }}
              transition={{ duration: 0.35 }}
              style={{
                display: "block",
                transformOrigin: "center",
              }}
            >
              {String(value).padStart(2, "0")}
            </motion.strong>
          </AnimatePresence>

          <span>{name}</span>
        </motion.div>
      ))}
    </div>
  );
}

function LightingTree() {
  const lightSpots = [
    { id: 1, x: 50, y: 15, color: "#FF3366" },
    { id: 2, x: 35, y: 30, color: "#00E5FF" },
    { id: 3, x: 65, y: 30, color: "#FFEA00" },
    { id: 4, x: 25, y: 50, color: "#00FF66" },
    { id: 5, x: 50, y: 55, color: "#B300FF" },
    { id: 6, x: 75, y: 50, color: "#FF6B00" },
    { id: 7, x: 15, y: 75, color: "#FF0033" },
    { id: 8, x: 35, y: 80, color: "#4242a5" },
    { id: 9, x: 65, y: 80, color: "#610a86" },
    { id: 10, x: 85, y: 75, color: "#3f81decf" },
  ];

  const [activeColor, setActiveColor] = useState(null);

  const [blastingId, setBlastingId] = useState(null);

  const handleBubbleClick = (id, color) => {
    setActiveColor(color);

    setBlastingId(id);

    setTimeout(() => {
      setBlastingId(null);
    }, 800);
  };

  return (
    <div className="lighting-tree-container">
      <img
        src={tree}
        alt="Christmas Tree"
        className="base-tree-img"
        style={{
          filter: activeColor
            ? `drop-shadow(0 0 30px ${activeColor}) drop-shadow(0 0 60px ${activeColor}) brightness(1.2) sepia(0.3)`
            : "drop-shadow(0 0 15px rgba(0,0,0,0.5))",
        }}
      />

      {lightSpots.map((spot) => {
        const isBlasting = blastingId === spot.id;

        return (
          <div
            key={spot.id}
            className="light-spot-wrapper"
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
          >
            <AnimatePresence>
              {!isBlasting && (
                <motion.button
                  className="light-spot"
                  style={{ "--light-color": spot.color }}
                  onClick={() => handleBubbleClick(spot.id, spot.color)}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  aria-label={`Pop bubble ${spot.id}`}
                />
              )}
            </AnimatePresence>

            {isBlasting && (
              <motion.div
                className="color-blast"
                style={{
                  backgroundColor: spot.color,
                  boxShadow: `0 0 40px ${spot.color}, 0 0 80px ${spot.color}`,
                }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 6, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [wish, setWish] = useState(null);
  const [sound, setSound] = useState(false);
  const [snowballExploding, setSnowballExploding] = useState(false);
  const [snowballs, setSnowballs] = useState([]);

  const audioRef = useRef(null);

  const [villageBursts, setVillageBursts] = useState([]);
  const [villageMessage, setVillageMessage] = useState(null);
  const [poppedBubbles, setPoppedBubbles] = useState({});

  const toggleSound = async () => {
    if (!audioRef.current) return;

    if (sound) {
      audioRef.current.pause();
      setSound(false);
    } else {
      try {
        await audioRef.current.play();
        setSound(true);
      } catch (error) {
        console.log("Unable to play music:", error);
      }
    }
  };

  const explodeGlobe = () => {
    if (snowballExploding) return;

    setSnowballExploding(true);

    const particles = Array.from({ length: 35 }, (_, i) => {
      const angle = (i / 35) * Math.PI * 2;

      const distance = 120 + Math.random() * 280;

      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        size: 6 + Math.random() * 18,
        duration: 0.7 + Math.random() * 0.9,
        delay: Math.random() * 0.25,
        rotate: Math.random() * 360,
      };
    });

    setSnowballs(particles);

    setTimeout(() => {
      setSnowballs([]);
      setSnowballExploding(false);
    }, 2200);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <audio ref={audioRef} src={christmasSong} loop />

      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          className="christmas"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <Snowfall />

          <header className="nav">
            <a href="#home" className="brand">
              <img width={100} src={tree1} alt="tree" />
              CHRISTMAS WONDERLAND
            </a>

            <nav>
              <a href="#home">HOME</a>
              <a href="#wonderland">WONDERLAND</a>
              <a href="#countdown">COUNTDOWN</a>
              <a href="#celebration">CELEBRATION</a>
              <a href="#gifts">GIFTS</a>
              <a href="#tree">TREE</a>
            </nav>

            <button
              className="sound-button"
              onClick={toggleSound}
              aria-label={sound ? "Mute music" : "Play music"}
            >
              {sound ? "SILENCE THE MAGIC" : "HEAR THE MAGIC"}
            </button>
          </header>

          <section
            className="hero"
            id="home"
            style={{ backgroundImage: `url(${snowman})` }}
          >
            <div className="hero-overlay" />

            <motion.div
              className="hero-decoration"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            >
              ✦
            </motion.div>

            <div className="hero-content">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                ✨ THE MOST WONDERFUL TIME OF THE YEAR ✨
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                Believe in the
                <b> Magic of Christmas</b>
              </motion.h1>

              <p>
                Enter a world where every snowflake tells a story, every light
                brings happiness and every gift holds a surprise.
              </p>

              <button
                className="christmas-button"
                onClick={() => scrollTo("wonderland")}
              >
                Explore the Magic <Sparkles size={18} />
              </button>
            </div>

            <div className="globe-wrapper">
              <AnimatePresence>
                {!snowballExploding && (
                  <motion.button
                    key="snow-globe"
                    className="globe"
                    onClick={explodeGlobe}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: [0, -20, 0],
                      rotate: [0, 3, 0, -3, 0],
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.2,
                      rotate: 180,
                      transition: { duration: 0.25 },
                    }}
                    transition={{
                      y: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      rotate: {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      opacity: { duration: 0.2 },
                      scale: { duration: 0.3 },
                    }}
                    aria-label="Click to release Christmas snow"
                  >
                    <img src={globe} alt="Christmas Snow Globe" />

                    <DancingSnowman />

                    <span>
                      UNWRAP THE SNOW GLOBE <br /> A SWEET SURPRISE AWAITS YOU!
                    </span>
                  </motion.button>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {snowballExploding && (
                  <motion.div
                    key="snow-explosion"
                    className="snow-explosion"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      className="explosion-flash"
                      initial={{ scale: 0.1, opacity: 1 }}
                      animate={{ scale: 3.5, opacity: 0 }}
                      transition={{
                        duration: 0.65,
                        ease: "easeOut",
                      }}
                    />

                    {Array.from({ length: 25 }).map((_, i) => (
                      <motion.span
                        key={`star-${i}`}
                        className="explosion-star"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          fontSize: `${12 + Math.random() * 22}px`,
                        }}
                        initial={{
                          opacity: 0,
                          scale: 0,
                          rotate: 0,
                        }}
                        animate={{
                          opacity: [0, 1, 0.4, 1, 0],
                          scale: [0, 1.5, 0.7, 1.3, 0],
                          rotate: [0, 90, 180, 270],
                        }}
                        transition={{
                          duration: 1.5 + Math.random(),
                          delay: Math.random() * 0.4,
                          ease: "easeInOut",
                        }}
                      >
                        ✨
                      </motion.span>
                    ))}

                    {Array.from({ length: 20 }).map((_, i) => (
                      <motion.span
                        key={`ice-${i}`}
                        className="frozen-crystal"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          fontSize: `${14 + Math.random() * 18}px`,
                        }}
                        initial={{
                          opacity: 0,
                          scale: 0,
                          rotate: 0,
                        }}
                        animate={{
                          opacity: [0, 1, 0.7, 0],
                          scale: [0, 1.4, 1, 0],
                          rotate: [0, 90, 180, 360],
                          y: [0, -30, 30],
                        }}
                        transition={{
                          duration: 1.8,
                          delay: Math.random() * 0.5,
                          ease: "easeOut",
                        }}
                      >
                        ❄
                      </motion.span>
                    ))}

                    {snowballs.map((ball) => (
                      <motion.span
                        key={ball.id}
                        className="explosion-snowball"
                        style={{
                          width: ball.size,
                          height: ball.size,
                          marginLeft: -ball.size / 2,
                          marginTop: -ball.size / 2,
                        }}
                        initial={{
                          x: 0,
                          y: 0,
                          scale: 0.2,
                          opacity: 1,
                          rotate: 0,
                        }}
                        animate={{
                          x: ball.x,
                          y: ball.y,
                          scale: [0.2, 1.4, 0.7],
                          opacity: [1, 1, 0],
                          rotate: ball.rotate,
                        }}
                        transition={{
                          duration: ball.duration,
                          delay: ball.delay,
                          ease: "easeOut",
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="hero-bottom">
              <span>LET THE MAGIC BEGIN</span>
              <ChevronDown />
            </div>
          </section>

          <section
            className="village"
            id="wonderland"
            style={{ backgroundImage: `url(${village})` }}
          >
            <div className="village-shade" />

            <div className="village-bubbles">
              {Array.from({ length: 25 }).map((_, i) => {
                if (poppedBubbles[i]) return null;

                return (
                  <motion.button
                    key={i}
                    className="village-bubble"
                    type="button"
                    aria-label={`Pop bubble ${i + 1}`}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{
                      y: [-20, -250, -500],
                      x: [0, Math.sin(i) * 60, Math.cos(i) * 80],
                      opacity: [0, 0.8, 0.6, 0],
                    }}
                    transition={{
                      duration: 7 + (i % 5),
                      delay: i * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.4 }}
                    whileTap={{ scale: 0.6 }}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();

                      const sectionRect = e.currentTarget
                        .closest(".village")
                        .getBoundingClientRect();

                      const pick =
                        villageWishes[
                          Math.floor(Math.random() * villageWishes.length)
                        ];

                      const showGift = Math.random() < 0.5;

                      setPoppedBubbles((prev) => ({ ...prev, [i]: true }));

                      if (showGift) {
                        const newBurst = {
                          id: Date.now() + Math.random(),
                          x: rect.left - sectionRect.left + rect.width / 2,
                          y: rect.top - sectionRect.top + rect.height / 2,
                          icon: pick.icon,
                        };

                        setVillageBursts((prev) => [...prev, newBurst]);

                        setTimeout(() => {
                          setVillageBursts((prev) =>
                            prev.filter((b) => b.id !== newBurst.id),
                          );
                        }, 1800);
                      } else {
                        const msg = {
                          id: Date.now() + Math.random(),
                          icon: pick.icon,
                          title: pick.title,
                          message: pick.message,
                        };

                        setVillageMessage(msg);

                        setTimeout(() => {
                          setVillageMessage((m) =>
                            m?.id === msg.id ? null : m,
                          );
                        }, 2800);
                      }
                    }}
                    style={{
                      left: `${(i * 37) % 100}%`,
                      bottom: `${(i * 13) % 30}%`,
                      width: `${22 + (i % 5) * 10}px`,
                      height: `${22 + (i % 5) * 10}px`,
                      pointerEvents: "auto",
                      cursor: "pointer",
                      border: "none",
                      padding: 0,
                    }}
                  />
                );
              })}
            </div>

            {villageBursts.map((b) => (
              <div
                key={b.id}
                className="village-burst"
                style={{ left: b.x, top: b.y }}
              >
                <motion.span
                  className="burst-ring"
                  initial={{ scale: 0.3, opacity: 1 }}
                  animate={{ scale: 5, opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />

                {Array.from({ length: 6 }).map((_, s) => {
                  const angle = (s / 6) * Math.PI * 2;

                  return (
                    <motion.span
                      key={s}
                      className="burst-sparkle"
                      initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                      animate={{
                        x: Math.cos(angle) * 60,
                        y: Math.sin(angle) * 60,
                        opacity: 0,
                        scale: 1.2,
                      }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      ✨
                    </motion.span>
                  );
                })}

                <motion.span
                  className="burst-gift"
                  initial={{ y: 0, scale: 0, opacity: 1, rotate: 0 }}
                  animate={{
                    y: -140,
                    scale: [0, 1.4, 1],
                    opacity: [1, 1, 0],
                    rotate: [0, 20, -15, 10],
                  }}
                  transition={{ duration: 1.6, ease: "easeOut" }}
                >
                  {b.icon}
                </motion.span>
              </div>
            ))}

            <AnimatePresence>
              {villageMessage && (
                <motion.div
                  key={villageMessage.id}
                  className="village-message"
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="village-message-icon">
                    {villageMessage.icon}
                  </span>

                  <div>
                    <strong>{villageMessage.title}</strong>
                    <p>{villageMessage.message}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              className="village-text"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span>❄ A LITTLE WORLD OF WONDER ❄</span>
              <h2>Christmas Wonderland</h2>
              <p>
                Follow the sparkling snow path and discover a beautiful world of
                Christmas dreams.
              </p>
            </motion.div>
          </section>

          <section
            className="countdown-section"
            id="countdown"
            style={{ backgroundImage: `url(${countdown})` }}
          >
            <div className="section-overlay" />

            <div className="section-content">
              <span>THE BIG DAY IS ALMOST HERE</span>
              <h2>Countdown to Christmas</h2>
              <p>Every second is a reason to celebrate!</p>

              <Countdown />

              <motion.div
                className="countdown-tree"
                animate={{ y: [0, -15, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <img width={250} src={santa} alt="" />
              </motion.div>

              <button
                className="christmas-button"
                onClick={() => scrollTo("celebration")}
              >
                Explore the Celebration
              </button>
            </div>
          </section>

          <section className="celebration" id="celebration">
            <div className="celebration-background">
              <img src={celebration} alt="Christmas celebration background" />
            </div>

            <div className="santa-walker">
              <div className="santa-sled">
                <img src={san} alt="Santa Claus" className="santa-img" />

                <div className="santa-gift-bag">🎁</div>
              </div>

              <div className="thrown-gifts">
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.span
                    key={i}
                    className="thrown-gift"
                    initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0 }}
                    animate={{
                      x: [0, 80 + i * 40, 200 + i * 60, 260 + i * 80],
                      y: [0, -160 - i * 10, -80 - i * 5, 120 + i * 15],
                      opacity: [0, 1, 1, 0],
                      rotate: [0, 180, 360, 540],
                      scale: [0, 1.2, 1, 0.6],
                    }}
                    transition={{
                      duration: 2.2,
                      delay: i * 1.4,
                      repeat: Infinity,
                      repeatDelay: 5.5,
                      ease: "easeOut",
                    }}
                  >
                    {["🎁", "🎀", "🧸", "⭐", "🍬", "🎄", "🔔", "❤️"][i]}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="santa-sparkles">
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="sparkle-trail"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                    x: [0, -30 - i * 15],
                    y: [0, Math.sin(i) * 20],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.4,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  style={{
                    left: `${40 - i * 3}%`,
                    bottom: `${10 + Math.sin(i) * 5}%`,
                  }}
                >
                  ✨
                </motion.span>
              ))}
            </div>

            <div className="celebration-content">
              <span>🎅 SANTA IS COMING TO TOWN</span>

              <h2>Celebrate the Magic</h2>

              <p>Gifts are flying, carols are singing and joy is in the air!</p>
            </div>
          </section>

          <section className="gifts-section" id="gifts">
            <div className="gifts-overlay" />

            <div className="gifts-content">
              <span>🎁 A SPECIAL SURPRISE FOR YOU 🎁</span>

              <h2>Santa's Gift Collection</h2>

              <p>Choose any gift and discover your Christmas wish</p>

              <div className="gifts-grid">
                {wishes.map((item, index) => (
                  <motion.button
                    key={item.title}
                    className="gift-box"
                    onClick={() => setWish(item)}
                    whileHover={{
                      scale: 1.12,
                      rotate: 5,
                      y: -12,
                    }}
                    whileTap={{ scale: 0.85 }}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <motion.span
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 2 + index * 0.2,
                        repeat: Infinity,
                      }}
                    >
                      🎁
                    </motion.span>

                    <h3>Surprise {index + 1}</h3>

                    <small>OPEN YOUR PRESENT</small>
                  </motion.button>
                ))}
              </div>
            </div>

            <AnimatePresence>
              {wish && (
                <motion.div
                  className="wish-popup"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setWish(null)}
                >
                  <motion.div
                    className="wish-card"
                    initial={{ scale: 0, rotateY: 180 }}
                    animate={{ scale: 1, rotateY: 0 }}
                    exit={{ scale: 0 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      className="popup-close"
                      onClick={() => setWish(null)}
                    >
                      <X />
                    </button>

                    <div className="wish-emoji">{wish.icon}</div>

                    <span>YOUR CHRISTMAS SURPRISE</span>

                    <h2>{wish.title}</h2>

                    <p>{wish.message}</p>

                    <div className="wish-sparkles">✨ 🎄 ✨</div>

                    <button
                      className="christmas-button"
                      onClick={() => setWish(null)}
                    >
                      Thank You!
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          <section
            className="tree-section"
            id="tree"
            style={{ backgroundImage: `url(${tree2})` }}
          >
            <div className="tree-content">
              <span>✨ A LITTLE CHRISTMAS MAGIC ✨</span>

              <h2>Light Up the Tree</h2>

              <p>POP A BUBBLE & IGNITE THE MAGIC</p>

              <LightingTree />
            </div>
          </section>

          <section className="final">
            <div className="firework firework-one">✹</div>
            <div className="firework firework-two">✺</div>
            <div className="firework firework-three">✦</div>

            <motion.div
              className="final-tree"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <img width={300} src={tree1} alt="tree" />
            </motion.div>

            <span>✨ THE GRAND CHRISTMAS ✨</span>

            <h2>Wishing You a</h2>

            <h1>MAGICAL CHRISTMAS</h1>

            <p>
              May your world be filled with love, your days with happiness and
              your heart with Christmas magic.
            </p>

            <div className="final-hearts">
              <Heart fill="currentColor" />
              MADE WITH LOVE
              <Heart fill="currentColor" />
            </div>

            <button
              className="christmas-button"
              onClick={() => scrollTo("home")}
            >
              Back to the Beginning <ArrowUp />
            </button>
          </section>

          <footer className="footer">
            <h2>🎄 Christmas Wonderland</h2>
            <p>Let every moment sparkle with Christmas magic</p>
            <span>HAPPY HOLIDAYS 2026</span>
          </footer>

          <button
            className="top-button"
            onClick={() => scrollTo("home")}
            aria-label="Back to top"
          >
            <ArrowUp />
          </button>
        </motion.div>
      )}
    </>
  );
}

export default App;
