import { motion } from "framer-motion";

const data = [
  { day: "Monday", value: 331 },
  { day: "Tuesday", value: 180 },
  { day: "Wednesday", value: 90 },
  { day: "Thursday", value: 220 },
  { day: "Friday", value: 130 },
  { day: "Saturday", value: 260 },
  { day: "Sunday", value: 300 },
];

const maxVal = Math.max(...data.map((d) => d.value));

const MAX_HEIGHT_PX = 300;

const Graph = () => {
  return (
    <div className="flex items-end gap-4 h-64 px-4 relative">
      {data.map((item, index) => {
        const heightPx = (item.value / maxVal) * MAX_HEIGHT_PX;

        return (
          <div
            key={index}
            className="flex flex-col items-center w-22 group relative"
          >
            <motion.div
              className="w-full bg-[#B881F980] backdrop-blur-2xl rounded-t-md transition-all duration-700"
              whileInView={{ height: heightPx }}
              initial={{ height: 0 }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
            />

            <span className="text-sm text-[#E7D4FD] mt-2">{item.day}</span>

            <div className="absolute -top-10 text-xs text-white bg-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition duration-200">
              {item.value} <br />
              players
            </div>
          </div>
        );
      })}
    </div>
  );
};

export { Graph };
