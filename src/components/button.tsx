import { motion } from "framer-motion";

interface ButtonProps {
  text: string;
  active?: boolean;
}

const Button = ({ text, active = false }: ButtonProps) => {
  return (
    <motion.div
      whileTap={{ scale: 0.9 }}
      className={`border-[.3vh] w-[200px] h-[60px] rounded-[16px] flex text-center items-center backdrop-blur-[100vh] border-[#B881F915] justify-center group ${
        active
          ? "bg-[#B881F930] hover:bg-white/1 hover:border-[#B881F950] backdrop-blur-[100vh]"
          : "bg-white/1 hover:bg-[#B881F930] border-[#B881F950] backdrop-blur-[100vh]"
      } `}
    >
      <p className="text-white/75 group-hover:text-white font-inter font-semibold text-[16px]">
        {text}
      </p>
    </motion.div>
  );
};

export { Button };
