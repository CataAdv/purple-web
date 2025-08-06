import { motion } from "motion/react";
import { Intro } from "./intro";
import { Collabs } from "./collabs";
import { PlayerStats } from "./playerStats";
import SmoothScroll from "../components/scroll";
import line from "../assets/lines.png";
import { Footer } from "../components/footer";
import { Navbar } from "../components/navbar";

const Pages = () => {
  return (
    <motion.div className="flex flex-col select-none">
      <SmoothScroll intensity={0} />
      <Intro />
      <motion.img
        className="bg-black w-full hidden xl:inline-flex md:h-[16vh]"
        src={line}
      />
      <Collabs />
      <motion.img
        className="bg-transparent w-full hidden xl:inline-flex md:h-[16vh] z-50"
        src={line}
      />
      <PlayerStats />
      <Footer />
      <Navbar />
    </motion.div>
  );
};

export { Pages };
