import useMediaQuery from "../../hooks/useMediaQuery";
import { motion } from "framer-motion";
import LineGradient from "../../components/LineGradient";
import { useAppContext } from "../../providers/AppContextProvider";

const MySkills = () => {
  const { about } = useAppContext();
  const isAboveMediumScreen = useMediaQuery("(min-width:1060px)");
  return (
    <div className="container overflow-hidden md:h-auto">
      <section id="about me" className="py-10">
        <div className="flex flex-col items-center justify-center md:flex-row md:justify-between md:gap-16 ">
          <motion.div
            className="flex-1 md:w-1/3"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.5, once: true }}
            transition={{ duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, y: -50 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <p className="mb-5 text-4xl font-semibold text-center md:text-start">
              About <span className="dark:text-yellow">Me</span>
            </p>
            <LineGradient className="mx-auto md:mx-0" width="w-[10rem]" />
            <p className="mt-10 leading-7 tracking-wide mb-7">
              {about?.description ?? ""}
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.5, once: true }}
            transition={{ duration: 0.75 }}
            variants={{
              hidden: { opacity: 0, y: -50 },
              visible: { opacity: 1, y: 0 },
            }}
            className="pl-2 mt-16 md:mt-0"
          >
            {isAboveMediumScreen ? (
              <div className="relative z-0 ">
                <img
                  src={about?.image_url ?? ""}
                  alt="skills"
                  className="z-10 bg-blue xl:max-w-[500px] sm:max-w-[400px] md:max-w-[420px] rounded-md"
                />
              </div>
            ) : (
              <img
                src="./image/main.png"
                alt="profile"
                className=" transition duration-500 z-10 w-full max-w-[400px] md:max-w-[450px]  rounded-t-[400px] "
              />
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};
export default MySkills;
