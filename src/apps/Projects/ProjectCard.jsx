import { TbArrowUpRight } from "react-icons/tb";
import Badge from "../../components/Badge";
import { LuCode2 } from "react-icons/lu";
const ProjectCard = ({ project }) => {
  const { title, img, url, description: desc } = project;
  const handleRedirect = () => {
    window.open(url[0], "_blank");
  };
  return (
    <>
      <div
        onClick={handleRedirect}
        className="bg-slate-100 group shadow-sm hover:scale-105 transition-all duration-300 ease-linear cursor-pointer flex flex-col gap-4 dark:bg-indigo-500/20  h-fit xs:h-auto sm:max-w-[80%] md:max-w-screen-sm md:min-h-[14.5rem] p-3  lg:h-full md:p-4 rounded-md mx-auto "
      >
        <div className="flex flex-col h-full gap-2 xs:flex-row sm:gap-4">
          <div className="flex-1 relative rounded-md group/img min-w-[10rem] overflow-hidden w-full min-h-[10rem]">
            <img
              className="rounded-md group-hover/img:scale-110 transition-all duration-300 ease-linear flex-1 min-w-[10rem] w-full min-h-[10rem] object-fill"
              src={img}
              alt=""
            />
            <div className="opacity-0 rounded-md  group-hover/img:opacity-100 z-[20] transition-all duration-300 ease-linear absolute inset-0 w-full h-full bg-black/30">
              <a
                className="opacity-0 absolute top-[50%] left-[50%] group-hover/img:opacity-100 flex gap-1 items-center justify-center px-4 py-3 text-sm bg-blue text-deep-blue rounded translate-y-[-50%] translate-x-[-50%]"
                href={url[1]}
                target="_blank"
              >
                <LuCode2 className="w-5 h-5" /> Code
              </a>
              {/**/}
            </div>
          </div>
          <div className="flex flex-col flex-1 px-2 mt-4 mb-2 space-y-3 xs:mt-0">
            <h4 className="text-[1.1rem] group-hover:text-blue transition-all duration-300 ease-linear font-medium">
              {title}{" "}
              <TbArrowUpRight className="inline-block -translate-y-[.15rem]" />
            </h4>
            <p className="flex-1 mb-4 text-sm leading-6 tracking-wide">
              {desc}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-start gap-3 mt-2 md:mb-0">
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
    </>
    // <div className="relative overflow-hidden transition duration-500 ease-in-out rounded-lg cursor-pointer group">
    //   <img className="object-cover w-96 h-80" src={img} alt={title} />
    //   <div
    //     className="absolute  z-20 right-0 left-0 bottom-0  text-slate-900 translate-y-0 h-[44px] group-hover:-translate-y-52 xs:group-hover:-translate-y-48
    //   transition duration-500 ease-in-out   "
    //   >
    //     <p className="px-2 py-2 text-xl font-semibold text-white bg-indigo-500 ">
    //       {title}
    //     </p>
    //     <div className="bg-slate-900/90 flex items-center justify-start flex-col gap-4 xs:group-hover:min-h-[195px] h-[210px] xs:h-[195px]  text-white py-4 px-2 sm:px-4">
    //       <p className="flex-1 h-full">{desc}</p>
    //       <div className="w-[100%] h-fit gap-2 flex  justify-between md:gap-5 items-center">
    //         <a
    //           rel="noreferrer"
    //           href={url[0]}
    //           target="_blank"
    //           className="flex items-center justify-center flex-1 gap-2 px-8 py-3 rounded-md cursor-pointer md:px-8 bg-yellow text-slate-900"
    //         >
    //           <FaEye />
    //           <p className="hidden xs:block">View</p>
    //         </a>
    //         <a
    //           rel="noreferrer"
    //           href={url[1]}
    //           target="_blank"
    //           className="flex items-center justify-center flex-1 gap-2 px-8 py-3 text-white bg-indigo-500 rounded-md cursor-pointer md:px-8"
    //         >
    //           <FaCode />
    //           <p className="hidden xs:block"> Code</p>
    //         </a>
    //       </div>
    //     </div>
    //   </div>
    // </div>
  );
};
export default ProjectCard;
// import { TbArrowUpRight } from "react-icons/tb";
// import { LuCode2 } from "react-icons/lu";
// import Badge from "../../components/Badge";

// const ProjectCard = ({ project }) => {
//   const { title, img, url, description: desc, techstacks } = project;

//   return (
//     <div
//       target="_blank"
//       rel="noopener noreferrer"
//       href={url[0]}
//       className="group relative w-full max-w-[28rem] mx-auto bg-slate-100 dark:bg-indigo-500/20 rounded-2xl overflow-hidden shadow-md hover:shadow-xl  transition-transform transform hover:-translate-y-1 duration-300"
//     >
//       {/* Border Glow */}

//       <div className="relative z-10 flex flex-col gap-4 p-5 sm:flex-row">
//         {/* Image */}
//         <div className="relative flex-shrink-0 w-full h-40 overflow-hidden rounded-lg sm:w-40 group-hover:shadow-md">
//           <img
//             src={img}
//             alt={title}
//             className="object-cover w-full h-full transition-transform duration-300 rounded-lg group-hover:scale-105"
//           />
//           <div className="absolute inset-0 flex items-center justify-center transition duration-300 opacity-0 bg-black/30 group-hover:opacity-100">
//             <a
//               href={url[1]}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-2 px-4 py-2 text-sm text-white rounded-md bg-blue"
//             >
//               <LuCode2 /> Code
//             </a>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="flex flex-col justify-between flex-1">
//           <div>
//             <h3 className="mb-2 text-lg font-semibold transition-colors text-slate-800 dark:text-white group-hover:text-blue-500">
//               {title}{" "}
//               <TbArrowUpRight className="inline-block -translate-y-[2px]" />
//             </h3>
//             <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
//               {desc}
//             </p>
//           </div>

//           {/* Badges */}
//           <div className="flex flex-wrap gap-2 mt-4">
//             {techstacks.map(({ title, background_color, color }, i) => (
//               <Badge
//                 key={i}
//                 title={title}
//                 backgroundColor={background_color}
//                 color={color}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectCard;
