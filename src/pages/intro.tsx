import { motion } from "framer-motion";
import bg1 from "../assets/bg1.png";
import bg2 from "../assets/bg2.png";
import bg3 from "../assets/bg3.png";
import bg4 from "../assets/bg4.png";
import bg5 from "../assets/bg5.png";

import { useEffect, useRef, useState } from "react";
import { Button } from "../components/button";

const Intro = () => {
  const images = [bg1, bg2, bg3, bg4, bg5];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const typewriterTitle = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.03,
        staggerChildren: 0.05,
      },
    },
  };

  const letterAnimation = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const text = "Made by Players, for Players";
  const description =
    "We’re not just another RPG server, we’re a Romanian-made universe where every choice you make matters. Purple Multiplayer brings together immersive gameplay, custom systems, and a growing community of players who live for story-driven experiences. Whether you're patrolling the streets, running a business, or making your way through the underground world, you’ll find your place here.";

  const descRef = useRef(null);

  return (
    <motion.div className="w-full h-screen bg-black">
      <motion.img
        key={index}
        initial={{ opacity: 0, filter: "blur(300px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
        className="absolute left-0 top-0 w-full h-full object-cover"
        src={images[index]}
        alt="bg"
      />

      <motion.div className="relative flex items-center justify-center z-50 w-full h-screen">
        <motion.div className="w-full flex justify-between px-5 md:px-30">
          <motion.div className="flex flex-col w-full mt-35">
            <motion.div className="flex flex-col gap-[1.5vh]">
              <motion.div
                className="rounded-2xl w-fit max-w-5xl"
                variants={typewriterTitle}
                initial="hidden"
                animate="visible"
              >
                <motion.p
                  className="text-white/85 md:text-[#E7D4FD80] font-inter h-[2.5vh] md:h-[4vh] font-bold text-2xl md:text-5xl md:text-[50px] flex flex-wrap blurred-text"
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  initial={{ opacity: 0, filter: "blur(300px)" }}
                  transition={{ duration: 0.6 }}
                >
                  {text.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      variants={letterAnimation}
                      className="whitespace-pre-wrap"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </motion.p>

                <motion.p
                  ref={descRef}
                  className="text-white/75 md:text-[#E7D4FD50] font-inter font-medium max-w-90 md:max-w-170 mt-4 text-sm md:text-xl flex flex-wrap whitespace-pre-wrap blurred-text"
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  initial={{ opacity: 0, filter: "blur(300px)" }}
                  transition={{ duration: 0.6 }}
                >
                  {description.split("").map((char, i) => (
                    <motion.span key={i} className="whitespace-pre-wrap">
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </motion.p>
              </motion.div>

              <motion.div
                className="flex gap-[.5vh] -ml-5 md:ml-0 scale-90 md:scale-100"
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                initial={{ opacity: 0, filter: "blur(300px)" }}
                transition={{ duration: 1 }}
              >
                <Button text="Start playing  →" active={true} />
                <Button text="Read our wiki  →" />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export { Intro };
