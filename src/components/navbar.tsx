import { motion } from "framer-motion";
import logo from "../assets/logo.png";
import { FaDiscord } from "react-icons/fa";

const Navbar = () => {
  return (
    <motion.div className="z-100 w-full flex items-center justify-center">
      <motion.div className="w-full rounded-0 radial top-0 md:top-6 md:rounded-[30px] md:w-[600px]">
        <img className="w-[110px] h-[33px] pointer-events-none" src={logo} />

        <motion.div>
          <motion.div
            className="bg-black/10 hover:bg-black/20 px-[15px] flex gap-[1vh] py-[10px] border border-white/10 items-center justify-center rounded-[16px] duration-75 group overflow-hidden"
            whileTap={{ scale: 0.9 }}
          >
            <FaDiscord className="text-[28px] text-[#5865F290] group-hover:text-[#5865F2] duration-300" />

            <a
              href="https://cataadv.com/purple"
              className="relative h-[20px] overflow-hidden w-[80px] flex items-center justify-center"
            >
              <motion.div
                className="absolute"
                initial={{ y: 0 }}
                whileTap={{ scale: 0.95 }}
              >
                <p className="font-inter italic text-[#5865F290] group-hover:text-[#5865F2] text-[16px] font-bold">
                  DISCORD
                </p>
              </motion.div>
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export { Navbar };
