// import React from "react";
// import pimage1 from "../../assets/onsitedesignlabs.jpeg";
// import pimage2 from "../../assets/onsitedigitalagency.jpeg";
// import pimage3 from "../../assets/attendanceportal.jpg";
// import { Link } from "react-router-dom";
// import { FaFolder, FaRegEye } from "react-icons/fa";
// import { MdOutlineCode } from "react-icons/md";
// import { HiArrowsExpand } from "react-icons/hi";

// const Projects = () => {
//   const professionalProjects = [
//     {
//       id: "onsite-design-lab",
//       title: "Onsite Design Lab Portfolio",
//       agency: "Onsite Digital Agency",
//       description:
//         "UI/UX Performance Reconstruction For the onsitedesignlabs platform, I led the conversion from WordPress to React to enhance user interaction and responsiveness. I transformed complex UI/UX designs into high-performance web pages that work flawlessly across all modern browsers and devices. By rebuilding the site in React, I was able to optimize the code structure, eliminate the bloat of legacy themes, and provide a more intuitive browsing experience for potential clients.",
//       image: pimage1,
//       tags: ["React", "JavaScript", "Tailwind", "Framer Motion"],
//       liveLink: "https://whimsical-nasturtium-2465c6.netlify.app/",
//       reverse: false,
//     },
//     {
//       id: "onsite-digital-agency",
//       title: "Onsite Digital Agency Portfolio",
//       agency: "Onsite Digital Agency",
//       description:
//         "successfully migrated the onsitedigitalagency portfolio from WordPress to a modern React-based architecture. My primary focus was on replicating the agency's high-fidelity designs into clean, modular code while significantly improving page load speeds.",
//       image: pimage2,
//       tags: ["React", "JavaScript", "Tailwind", "Framer Motion"],
//       liveLink: "https://beamish-gumdrop-568857.netlify.app/",
//       reverse: true,
//     },
//     {
//       id: "attendance-portal",
//       title: "Attendance Portal",
//       agency: "Onsite Digital Agency",
//       description:
//         "During my tenure at Onsite Agency, I completely redesigned the internal Attendance Portal. I replaced the old interface with a modern, fast UI that matches the style of the official Onsite Digital Agency website. Using HTML, CSS, and JavaScript, I made the portal easier to use and fully responsive for all devices while fixing bugs to ensure it works perfectly.",
//       image: pimage3,
//       tags: ["HTML", "CSS", "JavaScript"],
//       liveLink: "#",
//       reverse: false,
//     },
//   ];

//   return (
//     <>
//       <div className="min-h-[100vh] w-full pt-10 lg:pt-16 px-4 lg:px-20">
//         <div className="py-5 border-b-2 border-gray-600">
//           <h1 className="text-4xl lg:text-6xl text-[var(--font-color)] italic font-bold mt-10 text-center lg:text-left w-full">
//             Selected <span className="text-[var(--accent)]">Works</span>
//           </h1>
//           <p className="text-gray-400 mt-5 md:w-[670px] text-center md:text-left">
//             A curated collection of professional engineering projects and
//             personal experiments build with performance and scalability in mind.
//           </p>
//         </div>
//         {/* Professional Projects div */}
//         <div className="flex flex-col justify-start items-center lg:items-start gap-12 mt-5 w-full">
//           <h1 className="mt-5 text-3xl italic font-bold text-[var(--font-color)] text-center md:text-left pb-2 border-b-2 border-[var(--accent)] w-fit">
//             Professional Projects
//           </h1>

//           {professionalProjects.map((project) => (
//             <div
//               key={project.id}
//               className={`flex flex-col ${project.reverse ? "lg:flex-row-reverse" : "lg:flex-row"} w-full min-h-[50vh] bg-[var(--background-secondary)] rounded-lg justify-center items-center gap-5 p-4`}
//             >
//               <img
//                 className="w-[100%] lg:w-[50%] h-[30vh] sm:h-[40vh] lg:h-[50vh] rounded-xl opacity-70 object-cover"
//                 src={project.image}
//                 alt={project.title}
//               />

//               <div className="w-[100%] lg:w-[50%] min-h-[50vh] flex flex-col justify-center items-center md:items-start gap-5">
//                 <h3 className="text-sm text-[var(--accent)] uppercase italic font-bold text-center lg:text-left">
//                   {project.agency}
//                 </h3>
//                 <h1 className="text-2xl text-[var(--font-color)] font-bold italic text-center lg:text-left">
//                   {project.title}
//                 </h1>
//                 <p className="text-gray-400 text-sm text-center md:text-left">
//                   {project.description}
//                 </p>

//                 {/* Tags */}
//                 <div className="flex flex-wrap justify-center items-center gap-3">
//                   {project.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="py-2 px-5 bg-[var(--accent-hover)] text-[var(--font-color)] rounded-sm text-xs"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Buttons */}
//                 <div className="flex justify-center items-center gap-3 mt-4">
//                   <Link
//                     to={`/case-study/${project.id}`} // THIS IS THE IMPORTANT PART
//                     className="text-xs sm:text-sm min-[510px]:text-[16px] text-[var(--font-color)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] flex justify-center items-center gap-2 py-2 px-4 font-semibold rounded-md social-icon"
//                   >
//                     View Case Study <FaRegEye />
//                   </Link>

//                   {project.liveLink !== "#" && (
//                     <Link
//                       className="text-sm sm:text-sm min-[510px]:text-[16px] bg-gray-600/60 text-[var(--font-color)] py-2 px-4 rounded-md font-semibold hover:bg-gray-600/50 social-icon"
//                       to={project.liveLink}
//                       target="_blank"
//                     >
//                       Live Demo
//                     </Link>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Local Projects & Experiments */}
//         <div className="flex flex-col justify-start items-center lg:items-start gap-5 mt-5 w-full py-10 border-b-2 border-gray-500">
//           <h1 className="mt-5 text-3xl italic font-bold text-[var(--font-color)] text-center md:text-left pb-2 border-b-2 border-[var(--accent)] w-fit">
//             Local Projects & Experiments
//           </h1>
//           <div className="flex flex-wrap justify-center items-center gap-8 mt-10 w-full stagger-children">
//             <Link
//               className="flex flex-col justify-center items-start gap-3 p-6 bg-[var(--background-secondary)] w-[330px] min-h-[50vh] rounded-xl social-icon cursor-pointer"
//               to={"https://react-blogging-app-1.web.app/"}
//             >
//               <div className="flex justify-between items-center w-full">
//                 <FaFolder className="text-4xl text-[var(--accent)] p-2 bg-zinc-700 rounded-md" />
//                 <span className="flex justify-center items-center gap-3">
//                   <MdOutlineCode className="text-2xl text-gray-400" />
//                   <HiArrowsExpand className="text-2xl text-gray-400" />
//                 </span>
//               </div>
//               <h1 className="text-xl text-[var(--font-color)] font-bold">
//                 Blog Website
//               </h1>
//               <p className="text-sm text-gray-400  mt-2">
//                 I built a blogging platform where users can easily create, edit,
//                 and manage their own articles. The site features a clean reader
//                 interface and a secure dashboard for content management.
//               </p>
//             </Link>
//             <Link
//               className="flex flex-col justify-center items-start gap-3 p-6 bg-[var(--background-secondary)] w-[330px] min-h-[50vh] rounded-xl social-icon cursor-pointer"
//               to={"https://buy-sell-corner01.web.app/"}
//             >
//               <div className="flex justify-between items-center w-full">
//                 <FaFolder className="text-4xl text-[var(--accent)] p-2 bg-zinc-700 rounded-md" />
//                 <span className="flex justify-center items-center gap-3">
//                   <MdOutlineCode className="text-2xl text-gray-400" />
//                   <HiArrowsExpand className="text-2xl text-gray-400" />
//                 </span>
//               </div>
//               <h1 className="text-xl text-[var(--font-color)] font-bold">
//                 Buy Sell Corner
//               </h1>
//               <p className="text-sm text-gray-400 mt-2">
//                 I developed a responsive online marketplace called "Buy Sell
//                 Corner" that allows users to browse and purchase products
//                 seamlessly. It includes essential features like product
//                 categories, a functional shopping cart, and a user-friendly
//                 checkout process.
//               </p>
//             </Link>
//             <Link
//               className="flex flex-col justify-center items-start gap-3 p-6 bg-[var(--background-secondary)] w-[330px] min-h-[50vh] rounded-xl social-icon cursor-pointer"
//               to={"https://weatherly1604.web.app/"}
//             >
//               <div className="flex justify-between items-center w-full">
//                 <FaFolder className="text-4xl text-[var(--accent)] p-2 bg-zinc-700 rounded-md" />
//                 <span className="flex justify-center items-center gap-3">
//                   <MdOutlineCode className="text-2xl text-gray-400" />
//                   <HiArrowsExpand className="text-2xl text-gray-400" />
//                 </span>
//               </div>
//               <h1 className="text-xl text-[var(--font-color)] font-bold">
//                 Weatherly
//               </h1>
//               <p className="text-sm text-gray-400  mt-2">
//                 I created a real-time weather app that provides accurate local
//                 forecasts and conditions by connecting to a live weather API.
//                 The interface is designed to be simple and responsive, making it
//                 easy to check the weather on any device.
//               </p>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Projects;

import React from "react";
import pimage1 from "../../assets/onsitedesignlabs.jpeg";
import pimage2 from "../../assets/onsitedigitalagency.jpeg";
import pimage3 from "../../assets/attendanceportal.jpg";
import { Link } from "react-router-dom";
import { FaRegEye } from "react-icons/fa";
import { MdOutlineCode, MdOutlineEditNote } from "react-icons/md";
import { HiArrowsExpand } from "react-icons/hi";
import { CgWebsite } from "react-icons/cg";
import { IoCloudyNightSharp } from "react-icons/io5";

const Projects = () => {
  const professionalProjects = [
    {
      id: "onsite-design-lab",
      title: "Onsite Design Lab Portfolio",
      agency: "Onsite Digital Agency",
      label: "PROJECT 01",
      role: "Lead Developer",
      duration: "1 Month",
      impact: "WordPress → React",
      description:
        "UI/UX Performance Reconstruction — I led the conversion from WordPress to React to enhance user interaction and responsiveness. I transformed complex UI/UX designs into high-performance web pages that work flawlessly across all modern browsers and devices.",
      image: pimage1,
      tags: ["React", "JavaScript", "Tailwind", "Framer Motion"],
      liveLink: "https://whimsical-nasturtium-2465c6.netlify.app/",
      reverse: false,
    },
    {
      id: "onsite-digital-agency",
      title: "Onsite Digital Agency Portfolio",
      agency: "Onsite Digital Agency",
      label: "PROJECT 02",
      role: "Frontend Engineer",
      duration: "1 Week",
      impact: "2× Faster Load",
      description:
        "Successfully migrated the onsitedigitalagency portfolio from WordPress to a modern React-based architecture. My primary focus was on replicating the agency's high-fidelity designs into clean, modular code while significantly improving page load speeds.",
      image: pimage2,
      tags: ["React", "JavaScript", "Tailwind", "Framer Motion"],
      liveLink: "https://beamish-gumdrop-568857.netlify.app/",
      reverse: true,
    },
    {
      id: "attendance-portal",
      title: "Attendance Portal",
      agency: "Onsite Digital Agency",
      label: "PROJECT 03",
      role: "UI Developer",
      duration: "1 Month",
      impact: "Full Redesign",
      description:
        "During my tenure at Onsite Agency, I completely redesigned the internal Attendance Portal — replacing the old interface with a modern, fast UI matching the official Onsite Digital Agency website style, fully responsive across all devices.",
      image: pimage3,
      tags: ["HTML", "CSS", "JavaScript"],
      liveLink: null,
      reverse: false,
    },
  ];

  const localProjects = [
    {
      title: "Blog Website",
      description:
        "A blogging platform where users can create, edit, and manage articles. Features a clean reader interface and a secure dashboard for content management.",
      link: "https://react-blogging-app-1.web.app/",
      tags: ["React", "Firebase"],
      icon: <MdOutlineEditNote />,
    },
    {
      title: "Buy Sell Corner",
      description:
        "A responsive online marketplace with product categories, a functional shopping cart, and a user-friendly checkout process.",
      link: "https://buy-sell-corner01.web.app/",
      tags: ["React", "Firebase"],
      icon: <CgWebsite />,
    },
    {
      title: "Weatherly",
      description:
        "A real-time weather app providing accurate local forecasts by connecting to a live weather API — simple and responsive on any device.",
      link: "https://weatherly1604.web.app/",
      tags: ["React", "API"],
      icon: <IoCloudyNightSharp />,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[var(--background-primary)] text-[#F9FAFB] overflow-x-hidden">
      {/* ── Hero ── */}
      <header className="max-w-7xl mx-auto px-4 sm:px-8 pt-24 sm:pt-32 pb-14 sm:pb-24">
        <h1 className="reveal-top text-5xl sm:text-7xl md:text-[6rem] font-bold leading-[0.92] tracking-tight mb-6">
          Selected <span className="text-[var(--accent)] italic">Works.</span>
          <br />
          Built for Scale.
        </h1>

        <p className="reveal-bottom max-w-xl text-slate-400 text-base sm:text-lg leading-relaxed">
          A curated collection of professional engineering projects and personal
          experiments built with performance and scalability in mind.
        </p>
      </header>

      {/* ── Professional Projects ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-24 sm:mb-32">
        <div className="reveal-top mb-10 sm:mb-14 pb-4 border-b border-white/5">
          <p className="text-[10px] uppercase tracking-widest text-[var(--accent)] mb-1">
            Professional Work
          </p>
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight">
            Case Studies
          </h2>
        </div>

        <div className="flex flex-col gap-24 sm:gap-32">
          {professionalProjects.map((project) => (
            <div
              key={project.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              {/* Text */}
              <div
                className={`reveal-left ${project.reverse ? "lg:order-2" : "lg:order-1"}`}
              >
                <div className="flex flex-col gap-2 mb-6">
                  <span className="text-[var(--accent)] text-sm font-bold tracking-tight">
                    {project.label}
                  </span>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-none">
                    {project.title}
                  </h2>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500">
                    {project.agency}
                  </span>
                </div>

                <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
                  {project.description}
                </p>

                {/* Stats Card */}
                <div className="grid grid-cols-3 gap-4 sm:gap-6 p-5 sm:p-7 bg-[var(--background-secondary)] border border-white/[0.07] rounded-lg backdrop-blur-md mb-7">
                  {[
                    { label: "Role", value: project.role },
                    { label: "Duration", value: project.duration },
                    { label: "Impact", value: project.impact, accent: true },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="text-[9px] uppercase tracking-widest text-slate-600 mb-1">
                        {stat.label}
                      </p>
                      <p
                        className={`text-xs sm:text-sm font-semibold ${stat.accent ? "text-[var(--accent)]" : "text-[#F9FAFB]"}`}
                      >
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-white/5 border border-white/10 rounded text-[9px] uppercase tracking-widest text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/case-study/${project.id}`}
                    className="flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-5 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-bold transition-all active:scale-95"
                  >
                    View Case Study <FaRegEye />
                  </Link>

                  {project.liveLink && (
                    <Link
                      to={project.liveLink}
                      target="_blank"
                      className="flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-[#F9FAFB] px-5 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-semibold transition-all active:scale-95"
                    >
                      Live Demo
                    </Link>
                  )}
                </div>
              </div>

              {/* Image */}
              <div
                className={`reveal-right ${project.reverse ? "lg:order-1" : "lg:order-2"} aspect-video bg-white/[0.03] border border-white/[0.07] rounded-xl overflow-hidden relative group`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent opacity-40" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Local Projects & Experiments ── */}
      <section className="bg-[var(--background-secondary)] border-y border-white/5 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="reveal-top flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 mb-12 sm:mb-16">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[var(--accent)] mb-1">
                Personal R&amp;D
              </p>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold tracking-tight">
                Local Projects &amp; Experiments
              </h2>
            </div>
            <span className="text-[10px] uppercase tracking-widest text-slate-600">
              Digital Archive / 2024
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {localProjects.map((proj) => (
              <Link
                key={proj.title}
                to={proj.link}
                target="_blank"
                className="fade-reveal flex flex-col gap-4 p-7 sm:p-8 bg-[var(--background-primary)] border border-white/[0.07] rounded-lg backdrop-blur-sm hover:border-[var(--accent)] hover:shadow-[0_0_20px_rgba(60,131,246,0.07)] hover:-translate-y-1 transition-all duration-300 no-underline text-inherit"
              >
                <div className="flex justify-between items-center">
                  <span
                    className="material-symbols-outlined text-[var(--accent)] text-4xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {proj.icon}
                  </span>
                  <span className="flex gap-3">
                    <MdOutlineCode className="text-xl text-slate-600" />
                    <HiArrowsExpand className="text-xl text-slate-600" />
                  </span>
                </div>

                <h3 className="font-['Space_Grotesk'] text-lg font-bold tracking-tight text-[#F9FAFB]">
                  {proj.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed flex-1">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-1">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-white/5 border border-white/10 rounded text-[9px] uppercase tracking-widest text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 py-20 sm:py-28 text-center">
        <div className="reveal-bottom p-10 sm:p-16 rounded-2xl bg-[var(--background-secondary)] border border-white/[0.07] backdrop-blur-md relative overflow-hidden group">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Ready to build something great?
          </h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto text-sm sm:text-base">
            Currently open to freelance projects and full-time opportunities.
          </p>
          <Link
            className="inline-block bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-8 sm:px-12 py-3.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold transition-all active:scale-95 cursor-pointer"
            to="/contact"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Projects;
