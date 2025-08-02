import { useRef } from "react";
import LineGradient from "../../components/LineGradient";
// import { ablilities } from "../../data/data";
import { motion, useInView } from "framer-motion";
import { useAppContext } from "../../providers/AppContextProvider";
import DynamicIcon from "../../components/IconResolver";
const Abilities = () => {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
  });
  const { abilities } = useAppContext();
  return (
    <div className="container h-auto py-10">
      <section id="abilities">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          variants={{
            hidden: { opacity: 0, y: -50 },
            visible: { opacity: 1, y: 0 },
          }}
          className="flex flex-col items-center justify-center"
        >
          <h1 className="mb-5 text-4xl font-semibold">
            My <span className="dark:text-yellow"> Abilitities</span>
          </h1>
          <LineGradient width="w-[13rem]" />
        </motion.div>
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          ref={ref}
          variants={{
            hidden: { opacity: 0, y: -50 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 justify-center md:grid-cols-5 xl:grid:cols-9 gap-4 mt-16 rounded w-full h-full px-6  py-6 max-w-[1200px] mx-auto"
        >
          {abilities.map((item, i) => (
            <motion.div
              key={i}
              transition={{ duration: 0.2 }}
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              className="bg-slate-100 shadow-sm dark:bg-indigo-500/40 md:min-w-[150px] md:w-full md:px-4 md:mx-auto h-24 gap-2 rounded flex items-center justify-center flex-col "
            >
              {/* {item.icon} */}
              <DynamicIcon
                color={item.icon_color}
                size={30}
                iconName={item.icon_name}
              />
              <p className="text-xl"> {item.title}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};
export default Abilities;
