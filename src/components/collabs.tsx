import { motion } from "framer-motion";
import HoverEffect from "./hover";

interface CollaboratorProps {
  number: number;
  title: string;
  text: string;
  img: string;
}

const Collaborator = ({ number, title, text, img }: CollaboratorProps) => {
  return (
    <motion.div className="relative w-[400px] h-[400px] rounded-[.9vh] border-white/10 border-[.2vh] bg-clip-content opacity-98 hover:opacity-100 hover:border-white/15 group transition-all duration-300">
      <motion.img
        className="absolute z-0 left-0 top-0 w-full h-full pointer-events-none rounded-[.8vh]"
        src={img}
      />

      <motion.div className="px-4 py-3 flex flex-col w-full h-full justify-between items-start text-left">
        <p className="relative font-inter font-bold italic text-3xl uppercase text-[#E7D4FD50] group-hover:text-[#E7D4FD] transition-all duration-300">
          {number}
        </p>
        <motion.div>
          <p className="relative font-inter font-bold italic text-3xl uppercase text-[#E7D4FD85] group-hover:text-[#E7D4FD] transition-all duration-300">
            {title}
          </p>
          <p className="relative font-inter text-md text-[#E7D4FD75] group-hover:text-[#E7D4FD] group-hover:opacity-90 transition-all duration-300">
            {text}
          </p>
        </motion.div>
      </motion.div>

      <HoverEffect />
    </motion.div>
  );
};

export { Collaborator };
