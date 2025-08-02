import { motion } from "framer-motion";
import SocialMediaIcons from "../../components/SocialMediaIcons";
import { Link } from "react-scroll";
import { FaDownload } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { useAppContext } from "../../providers/AppContextProvider";
const Landing = () => {
  const { about } = useAppContext();

  return (
    <div className="min-h-screen hero">
      <section
        id="home"
        className="container md:mb-[6.5rem] md:pt-32 md:flex md:justify-between md:items-center h-fit gap-16 py-10 "
      >
        {/* Image Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          variants={{
            hidden: { opacity: 0, y: -50 },
            visible: { opacity: 1, y: 0 },
          }}
          className="z-10 flex justify-center mt-16 md:order-2 basis-3/5 md:mt-8"
        >
          <img
            src={about?.landing_img ?? ""}
            className="max-w-[250px] md:max-w-[400px]  xl:max-w-[500px] max-h-[500px]"
            alt="profile"
          />
        </motion.div>
        {/* Main section */}
        <div className="z-30 mt-12 basis-2/5 md:mt:32">
          {/* Heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.5, once: true }}
            transition={{ duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, y: -50 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <p className="text-center md:text-start"> Hello There! </p>
            <p className="xl:text-6xl text-4xl  z-10 text-center md:text-start leading-[3rem]">
              I'm La Woon <br />
              <span className="mt-4 text-blue dark:text-yellow ">
                Htet Aung
              </span>
            </p>
            <p className="mt-5 text-xl font-semibold text-center mb-7 md:text-start">
              I Am{" "}
              <TypeAnimation
                sequence={about?.sequence_texts ?? []}
                wrapper="span"
                speed={150}
                className="text-blue"
                repeat={Infinity}
              />
            </p>
          </motion.div>
          <motion.div
            className="flex flex-col justify-center gap-4 mt-5 md:flex-row md:gap-8 md:justify-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, y: -50 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Link
              smooth={true}
              duration={500}
              className="py-4 font-semibold text-center transition duration-500 rounded-sm cursor-pointer bg-blue md:text-start text-deep-blue px-7 hover:scale-90 hover:text-white"
              to="contact"
            >
              Contact Me
            </Link>
            <a
              href={about?.cv_url ?? "#"}
              target="_blank"
              download
              className="rounded-sm bg-blue py-0.5 px-0.5 hover:scale-90 transition duration-500"
            >
              <div className="flex items-center justify-center w-full h-full px-10 py-3 transition-transform duration-500 bg-white rounded-sm dark:bg-deep-blue">
                <FaDownload className="mr-2" /> CV
              </div>
            </a>
          </motion.div>
          <motion.div
            className="flex justify-center md:mt-5 md:justify-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.5, once: true }}
            transition={{ delay: 0.8, duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, y: -20 },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
          >
            <SocialMediaIcons />
          </motion.div>
        </div>
      </section>
    </div>
  );
};
export default Landing;
