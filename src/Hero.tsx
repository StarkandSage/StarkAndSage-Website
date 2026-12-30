import { useState } from "react";
import { LazyMotion, MotionConfig, domAnimation, type Variants } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowDown, ArrowRight, BrainCircuit, MessagesSquare, Workflow } from "lucide-react";

const ease = [0.2, 0.7, 0.2, 1] as const;

const copy: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

const focuses = [
  { label: "Smarter workflows", node: "node-b", icon: Workflow },
  { label: "AI that works for people", node: "node-a", icon: BrainCircuit },
  { label: "Better conversations", node: "node-c", icon: MessagesSquare },
];

function Hero() {
  const [selected, setSelected] = useState("AI that works for people");

  // reducedMotion="user" drops movement for visitors who ask their device for less motion
  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <section className="hero" id="home">
        <m.div className="hero-copy" variants={copy} initial="hidden" animate="visible">
          <m.div className="eyebrow" variants={rise}>
            <span className="eyebrow-line" /> STARK & SAGE SOLUTIONS
          </m.div>
          <m.h1 variants={copy}>
            <m.span className="hero-line" variants={rise}>Building Smarter </m.span>
            <m.span className="hero-line" variants={rise}>Businesses with <em>AI.</em></m.span>
          </m.h1>
          <m.p className="hero-text" variants={rise}>
            We help businesses simplify operations, improve customer experiences and unlock new growth opportunities through websites, intelligent automation, creative content and practical AI solutions.
          </m.p>
          <m.p className="hero-supporting" variants={rise}>
            We combine artificial intelligence, intelligent automation and
            thoughtful product engineering to solve real-world business
            challenges.
          </m.p>
          <m.div className="hero-actions" variants={rise}>
            <a href="#solutions" className="button button-dark">
              Explore Our Solutions <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="text-link">
              Let’s Talk <ArrowDown size={14} aria-hidden="true" />
            </a>
          </m.div>
        </m.div>
        <m.div
          className="hero-art"
          aria-label="Explore our areas of focus"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <div className="hero-graphic">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-orbit orbit-three" />
            <svg className="hero-flow" viewBox="0 0 800 380" preserveAspectRatio="none" aria-hidden="true">
              <path className="flow-path flow-path-one" d="M175 74 C245 88 320 135 400 190" />
              <path className="flow-path flow-path-two" d="M685 156 C600 150 505 168 400 190" />
              <path className="flow-path flow-path-three" d="M270 280 C315 250 355 215 400 190" />
              <circle className="flow-dot" r="5"><animateMotion dur="3s" repeatCount="indefinite" path="M175 74 C245 88 320 135 400 190" /></circle>
              <circle className="flow-dot flow-dot-two" r="5"><animateMotion dur="3s" repeatCount="indefinite" path="M685 156 C600 150 505 168 400 190" /></circle>
              <circle className="flow-dot flow-dot-three" r="5"><animateMotion dur="3s" repeatCount="indefinite" path="M270 280 C315 250 355 215 400 190" /></circle>
            </svg>
            <span className="flow-hub" aria-hidden="true" />
            {focuses.map(({ label, node, icon: Icon }) => (
              <m.div
                className={`art-node ${node} ${selected === label ? "is-selected" : ""}`}
                key={node}
                initial={{ scale: 0.4 }}
                animate={{ scale: selected === label ? 1.18 : 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <Icon size={17} aria-hidden="true" />
              </m.div>
            ))}
            <div className="hero-focuses" role="group" aria-label="Choose a focus">
              {focuses.map(({ label }) => (
                <button
                  className={selected === label ? "active" : ""}
                  type="button"
                  key={label}
                  onClick={() => setSelected(label)}
                  aria-pressed={selected === label}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="art-caption">
              TECHNOLOGY WITH PURPOSE <i>✳</i>
            </span>
          </div>
        </m.div>
        <a className="scroll-cue" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
        </a>
      </section>
    </MotionConfig>
    </LazyMotion>
  );
}

export default Hero;
