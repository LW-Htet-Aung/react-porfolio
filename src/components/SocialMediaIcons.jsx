// import { socialLinks } from "../data/data";

import { useAppContext } from "../providers/AppContextProvider";
import DynamicIcon from "./IconResolver";

const SocialMediaIcons = () => {
  const { socialLinks } = useAppContext();

  if (socialLinks?.length === 0) {
    return;
  }
  return (
    <div className="flex justify-center gap-4 my-4 md:my-10 md:gap-7">
      {socialLinks.map((link, i) => {
        return (
          <a
            key={i}
            href={link?.to_url ?? "#"}
            className={`cursor-pointer text-white hover:-translate-y-2 transition duration-500 text-2xl rounded-sm  p-1`}
            style={{ backgroundColor: link?.color ?? "#fff" }}
            target="_blank"
          >
            <DynamicIcon size={30} iconName={link?.icon_name} />
          </a>
        );
      })}
    </div>
  );
};

export default SocialMediaIcons;
