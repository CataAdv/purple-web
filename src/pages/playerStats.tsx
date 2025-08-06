import { motion } from "framer-motion";
import bg from "../assets/bg_stats.png";
import { Graph } from "../components/graph";

const PlayerStats = () => {
  return (
    <motion.div className="relative w-full h-screen bg-black">
      <motion.img
        className="absolute left-0 top-0 w-full h-full opacity-20 pointer-events-none object-cover"
        src={bg}
      />

      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-t from-black to-transparent" />

      <motion.div className="flex flex-col items-center w-full h-full justify-between py-30 text-center">
        <motion.div className="flex flex-col w-full items-center justify-center">
          <motion.p
            className="text-[#E7D4FD80] font-inter text-center w-auto font-bold text-3xl md:text-6xl flex uppercase flex-wrap"
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            initial={{ opacity: 0, filter: "blur(300px)" }}
            transition={{ duration: 0.6 }}
          >
            PLAYER EVOLUTION
          </motion.p>
          <motion.p
            className="text-[#E7D4FD50] font-inter text-sm md:text-xl font-medium max-w-145 mt-4 flex flex-wrap whitespace-pre-wrap"
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            initial={{ opacity: 0, filter: "blur(30px)" }}
            transition={{ duration: 0.3 }}
          >
            Here you’ll find a table with key statistics and player evolution
            data. Track progress, analyze performance, and see how players are
            evolving over time!
          </motion.p>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          initial={{ opacity: 0, filter: "blur(300px)" }}
          transition={{ duration: 0.2 }}
          className="scale-50 md:scale-100"
        >
          <Graph />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export { PlayerStats };
