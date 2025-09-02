import React, { useState } from "react";
import useMediaQuery from "../../hooks/useMediaQuery";
import DesktopNav from "./DesktopNav";
import MobileNavbar from "./MobileNavbar";
import { motion } from "framer-motion";

const Navbar = ({ isTopOfPage, selectedPage, setSelectedPage }) => {
  const [isMenuToggle, setIsMenuToggle] = useState(false);
  const isAboveSmallScreens = useMediaQuery("(min-width:840px");
  const navbarBackground = isTopOfPage
    ? "w-full"
    : "bg-glass bg-white dark:bg-[#010026] dark:bg-yellow  rounded-full w-[65%]  mx-auto  md:py-4 top-3";
  return (
    <>
      <motion.header
        initial={false}
        animate={{
          width: isTopOfPage ? "100%" : "fit-content",
          borderRadius: isTopOfPage ? "0rem" : "9999px", // full rounded
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={`z-40 fixed top-0 left-0 right-0 py-3 md:py-4 mx-auto ${
          isTopOfPage
            ? ""
            : !isAboveSmallScreens
            ? ""
            : "top-4 backdrop-blur-md backdrop-saturate-150 bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 shadow-md  "
        }`}
      >
        <nav
          className={`container flex items-center justify-between w-5/6  transition-all duration-300 ease-in-out ${
            isTopOfPage ? "mx-auto" : "!m-0 !w-full"
          }`}
        >
          {/* <h4
            className={`${
              isTopOfPage
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible absolute"
            } text-3xl font-bold`}
          >
            LWHA
          </h4> */}
          {isAboveSmallScreens && (
            <div className="h-[40px] flex items-center">
              <motion.div
                initial={false}
                animate={{
                  opacity: isTopOfPage ? 1 : 0,
                  x: isTopOfPage ? 0 : "-20",
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-3xl font-bold "
              >
                LWHA
              </motion.div>
            </div>
          )}
          {isAboveSmallScreens ? (
            <motion.div
              className="flex justify-between text-sm font-medium sm:gap-6 md:gap-10 font-poppins"
              animate={{
                x: isTopOfPage ? 0 : "-7%",
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <DesktopNav
                selectedPage={selectedPage}
                setSelectedPage={setSelectedPage}
              />
            </motion.div>
          ) : null}
        </nav>
      </motion.header>

      {!isAboveSmallScreens && (
        <MobileNavbar
          setIsMenuToggle={setIsMenuToggle}
          isMenuToggle={isMenuToggle}
          selectedPage={selectedPage}
          setSelectedPage={setSelectedPage}
        />
      )}
    </>
  );
};

export default Navbar;
