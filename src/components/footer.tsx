import logo from "../assets/logo.png";
import { FaInstagram, FaDiscord, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="w-full bg-black px-8 md:px-60 py-16 md:py-32">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 w-full">
        <div className="flex justify-center md:justify-start">
          <img
            className="scale-75 md:scale-100 min-w-[200px] min-h-[60px] max-w-[200px] max-h-[60px] opacity-60"
            src={logo}
          />
        </div>

        <div className="flex flex-col items-center md:items-start text-left text-[1.6vh] gap-[1.2vh] text-[#E7D4FD] font-inter">
          <a
            className="flex items-center gap-2 hover:text-[#b08ed8] hover:cursor-pointer"
            href="#"
          >
            <FaInstagram size={18} />
            <p>Instagram</p>
          </a>
          <a
            className="flex items-center gap-2 hover:text-[#b08ed8] hover:cursor-pointer"
            href="https://cataadv.com/purple"
          >
            <FaDiscord size={18} />
            <p>Discord</p>
          </a>
          <a
            className="flex items-center gap-2 hover:text-[#b08ed8] hover:cursor-pointer"
            href="#"
          >
            <FaYoutube size={18} />
            <p>YouTube</p>
          </a>
        </div>

        <div className="flex justify-center md:justify-end text-center md:text-right text-white text-sm">
          <p className="max-w-[300px]">
            Purple Multiplayer is not affiliated with or endorsed by Take-Two,
            Rockstar North Interactive, or any other rights holder. All
            trademarks used belong to their respective owners.
          </p>
        </div>
      </div>

      <div className="w-full h-px bg-white/25 rounded-full mt-12 mb-8" />

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 text-white/50 text-base text-center sm:text-left">
        <p className="transition">
          Copyright{" "}
          <a
            href="https://cataadv.com"
            className="text-[#E7D4FD] hover:text-[#b08ed8] hover:cursor-pointer"
          >
            @cataadv.com
          </a>
        </p>
        <p className="hover:text-white/75 transition hover:cursor-pointer">
          Privacy Policy
        </p>
        <p className="hover:text-white/75 transition hover:cursor-pointer">
          Terms And Conditions
        </p>
        <p className="hover:text-white/75 transition hover:cursor-pointer">
          RAGE.MP
        </p>
      </div>
    </div>
  );
};

export { Footer };
