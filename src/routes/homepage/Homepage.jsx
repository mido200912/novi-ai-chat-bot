import { Link } from "react-router-dom";
import "./homepage.css";
import { TypeAnimation } from "react-type-animation";
import { useState } from "react";

const Homepage = () => {
  const [typingStatus, setTypingStatus] = useState("human1");

  return (
    <div className="homepage">
      <img src="/orbital.png" alt="orbital" className="orbital" />
      <div className="left">
        <h1 className="text-4xl md:text-5xl">NOVI AI</h1>
        <h2 className="text-xl md:text-2xl mt-2">Assess planetary habitability with AI</h2>
        <h3 className="text-sm md:text-base mt-3 text-gray-300">
          An AI system that analyzes planetary data. It evaluates gravity,
          atmospheric composition, and planet type (terrestrial or gaseous) to
          provide a habitability likelihood.
        </h3>
        <Link to="/dashboard" className="inline-block mt-4 px-4 py-2 text-sm md:text-base rounded bg-yellow-400 text-black font-semibold">
          Get Started
        </Link>
      </div>
      <div className="right">
        <div className="imgContainer">
          <div className="bgContainer">
            <div className="bg"></div>
          </div>
          <img src="/bot.png" alt="assistant" className="bot" />
          <div className="chat">
            <img
              src={
                typingStatus === "human1"
                  ? "/human1.jpeg"
                  : typingStatus === "human2"
                  ? "/human2.jpeg"
                  : "/bot.png"
              }
              alt="chat-avatar"
            />
            <TypeAnimation
              sequence={[
                "Human: Kepler-186f — gravity 1.0 g, atmosphere: N₂/O₂ mix, terrestrial",
                2000,
                () => {
                  setTypingStatus("bot");
                },
                "Bot: Habitability score: High. Oxygen present and gravity suitable.",
                2000,
                () => {
                  setTypingStatus("human2");
                },
                "Human2: Gliese 667Cc — gravity 1.8 g, atmosphere: CO₂ rich, terrestrial",
                2000,
                () => {
                  setTypingStatus("bot");
                },
                "Bot: Habitability score: Low. High gravity and dense CO₂ atmosphere.",
                2000,
                () => {
                  setTypingStatus("human1");
                },
              ]}
              wrapper="span"
              className="type-text text-sm md:text-base"
              repeat={Infinity}
              cursor={true}
              omitDeletionAnimation={true}
            />
          </div>
        </div>
      </div>
      <div className="terms">
        <img src="/logo.png" alt="logo" />
        <div className="links">
          <Link to="/">Terms of Service</Link>
          <span>|</span>
          <Link to="/">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
