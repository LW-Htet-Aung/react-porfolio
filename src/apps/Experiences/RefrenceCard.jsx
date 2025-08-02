import { TbArrowUpRight } from "react-icons/tb";
import Badge from "../../components/Badge";

const RefrenceCard = ({ project }) => {
  const handleRedirect = () => {
    if (project.url) {
      window.open(project.url, "_blank");
    }
    return;
  };
  return (
    <div
      onClick={handleRedirect}
      className="bg-slate-100 h-full group shadow-sm hover:scale-105 transition-all duration-300 ease-linear cursor-pointer flex flex-col dark:bg-indigo-500/20 max-w-[22rem] min-h-[22rem] md:min-h-[23.5rem] lg:min-h-[22rem] p-2 rounded-md mx-auto "
    >
      <img
        className="rounded-md min-w-[10rem] w-full h-[10rem] object-fill"
        src={project?.img}
        alt=""
      />
      <div className="flex flex-col flex-1 px-2 mt-4 mb-2 space-y-3">
        <h4 className="text-[1.1rem] group-hover:text-blue transition-all duration-300 ease-linear font-medium">
          {project.title}{" "}
          {project.url && (
            <TbArrowUpRight className="inline-block -translate-y-[.15rem]" />
          )}
        </h4>
        <p className="flex-1 mb-4 text-sm leading-6 tracking-wide">
          {project.description}
        </p>
      </div>
      <div className="flex flex-wrap justify-start gap-3 px-2 mb-2">
        {project.techstacks.map(
          ({ title, background_color: backgroundColor, color }, i) => (
            <Badge
              title={title}
              key={i}
              backgroundColor={backgroundColor}
              color={color}
            />
          )
        )}
      </div>
    </div>
  );
};
export default RefrenceCard;
