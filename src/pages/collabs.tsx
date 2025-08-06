import { motion } from "framer-motion";
import { Collaborator } from "../components/collabs";

import dev from "../assets/dev.png";
import creator from "../assets/creator.png";
import tester from "../assets/testers.png";
import bg from "../assets/bg_collabs.png";

const Collabs = () => {
  const typewriterText = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.1,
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

  const title = "we need collaborators with";

  return (
    <motion.div className="relative w-full h-auto bg-black flex flex-col items-center justify-center gap-0 xl:gap-64">
      <motion.img
        initial={{ opacity: 0, filter: "blur(300px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1 }}
        src={bg}
        className="absolute w-full left-0 top-0 object-cover"
      />

      <motion.div className=" md:mt-0 flex flex-col gap-1 md:gap-4 items-center justify-start text-center">
        <motion.p
          className="uppercase text-[#E7D4FD85] text-3xl md:text-6xl max-w-full font-bold select-none break-words"
          variants={typewriterText}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          initial={{ opacity: 0, filter: "blur(300px)" }}
          transition={{ duration: 0.6 }}
        >
          {title.split(" ").map((word, i) => (
            <span key={i} className="inline-block">
              {word.split("").map((char, j) => (
                <motion.span
                  key={j}
                  variants={letterAnimation}
                  className="whitespace-pre-wrap"
                >
                  {char}
                </motion.span>
              ))}
              {"\u00A0"}
            </span>
          ))}
        </motion.p>

        <motion.p
          className="text-[#E7D4FD50] text-sm md:text-xl font-semibold select-none max-w-5xl"
          variants={typewriterText}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          initial={{ opacity: 0, filter: "blur(300px)" }}
          transition={{ duration: 0.6 }}
        >
          We are looking for talented individuals to join our team. We will
          create specific sections with the skills and requirements we need.
          Stay tuned for more details!
        </motion.p>
      </motion.div>

      <motion.div
        className="flex flex-col md:flex-row gap-[3.6vh] scale-60 -mt-30 md:mt-0 xl:scale-100"
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        initial={{ opacity: 0, filter: "blur(300px)" }}
        transition={{ duration: 1 }}
      >
        <Collaborator
          number={1}
          title={"developers"}
          text={
            "Are you a developer looking for more challenges? Join our team and take your skills to the next level! We're looking for passionate developers to work on exciting and innovative projects. Stay tuned for more details!"
          }
          img={dev}
        />
        <Collaborator
          number={2}
          title={"content creators"}
          text={
            "Are you a content creator looking for exciting new projects to showcase? We’re looking for creative individuals to help us spread the word and create engaging content. If you love sharing new experiences with your audience, join us and be part of something amazing!"
          }
          img={creator}
        />
        <Collaborator
          number={3}
          title={"BETA TESTERS"}
          text={
            "Are you passionate about testing and helping improve new projects? We're looking for dedicated beta testers to help us identify bugs and provide valuable feedback. Join us and be a part of the process to make our projects even better!"
          }
          img={tester}
        />
      </motion.div>
    </motion.div>
  );
};

export { Collabs };
