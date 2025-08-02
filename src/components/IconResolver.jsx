import { useEffect, useState } from "react";
const prefixToPackage = {
  fa: () => import("react-icons/fa"),
  si: () => import("react-icons/si"),
  // md: () => import("react-icons/md"),
  // ai: () => import("react-icons/ai"),
  // bs: () => import("react-icons/bs"),
  // io: () => import("react-icons/io"),
};

const iconCache = {};

const DynamicIcon = ({ iconName, ...props }) => {
  const [IconComponent, setIconComponent] = useState(null);

  useEffect(() => {
    if (!iconName) return;

    const loadIcon = async () => {
      if (iconCache[iconName]) {
        setIconComponent(() => iconCache[iconName]);
        return;
      }

      const prefix = iconName.slice(0, 2).toLowerCase();
      const loader = prefixToPackage[prefix];

      if (!loader) {
        console.warn(`Unsupported icon prefix: ${prefix}`);
        return;
      }

      try {
        const icons = await loader(); // dynamically import
        const Component = icons[iconName];

        if (Component) {
          iconCache[iconName] = Component;
          setIconComponent(() => Component);
        } else {
          console.warn(`Icon ${iconName} not found`);
        }
      } catch (e) {
        console.error(`Failed to load icon "${iconName}":`, e);
      }
    };

    loadIcon();
  }, [iconName]);

  if (!IconComponent) return null;

  return <IconComponent {...props} />;
};

export default DynamicIcon;
