import { links } from "../../data/data";
import Link from "./Link";

const DesktopNav = ({ selectedPage, setSelectedPage }) => {
  return (
    <>
      {/* <div className="flex justify-between text-sm font-medium sm:gap-6 md:gap-10 font-poppins"> */}
      {links.map((link, i) => (
        <Link
          key={i}
          page={link}
          selectedPage={selectedPage}
          setSelectedPage={setSelectedPage}
        />
      ))}
    </>
    // </div>
  );
};
export default DesktopNav;
