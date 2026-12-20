import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaBriefcase, FaBars, FaDownload } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { GrContact, GrProjects } from "react-icons/gr";
import "animate.css";
import SyedYaamin_Resume from "../assets/SyedYaamin_Resume.pdf";

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* <======= Navbar Container =====================================> */}
      <div className="navbar flex justify-between px-6 sm:px-10 lg:px-20 xl:px-30 bg-fixed items-center bg-[var(--background-primary)] border-b-2 border-b-gray-800 rounded-b-sm text-white fixed top-0 w-full z-50">
        <Link
          className="btn border-none hover:bg-[var(--accent)] bg-[var(--background-primary)] social-icon"
          to="/"
        >
          <h1 className="text-[var(--accent)] hover:text-[var(--font-color)] text-[1rem] font-semibold sm:text-[2rem] xl:text-[2.5rem]">
            Syed Yaamin
          </h1>
        </Link>

        {/* <======= Bars Button ===================================>*/}
        <div className="lg:hidden">
          <button onClick={() => setOpen(!open)}>
            <h1 className="text-[var(--accent)] font-bold text-xl sm:text-3xl hover:bg-[var(--accent)] hover:text-[var(--font-color)] p-2 rounded-md">
              <FaBars />
            </h1>
          </button>
        </div>

        {/* <======= Desktop Menu Styling ===================================>*/}
        <div className="hidden lg:block">
          <ul className="flex justify-start items-center gap-8 text-md font-medium py-2 xl:gap-5">
            <li
              className={`${
                isActive("/")
                  ? "bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--font-color)]"
                  : "bg-[var(--background-primary)]"
              } hover:bg-[var(--accent)] cursor-pointer rounded-xl`}
            >
              <Link className="flex items-center gap-2 p-2 xl:p-3" to="/">
                <FaHome /> <span>Home</span>
              </Link>
            </li>
            <li
              className={`${
                isActive("/about")
                  ? "bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--font-color)]"
                  : "bg-[var(--background-primary)]"
              } hover:bg-[var(--accent)] cursor-pointer rounded-xl`}
            >
              <Link className="flex items-center gap-2 p-2 xl:p-3" to="/about">
                <CgProfile /> <span>About</span>
              </Link>
            </li>
            <li
              className={`${
                isActive("/contact")
                  ? "bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--font-color)]"
                  : "bg-[var(--background-primary)]"
              } hover:bg-[var(--accent)] cursor-pointer rounded-xl`}
            >
              <Link className="flex items-center gap-2 p-2 xl:p-3" to="/contact">
                <GrContact /> <span>Contact</span>
              </Link>
            </li>
            <li
              className={`${
                isActive("/projects")
                  ? "bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--font-color)]"
                  : "bg-[var(--background-primary)]"
              } hover:bg-[var(--accent)] cursor-pointer rounded-xl`}
            >
              <Link className="flex items-center gap-2 p-2 xl:p-3" to="/projects">
                <GrProjects /> <span>Projects</span>
              </Link>
            </li>
          </ul>
        </div>
        <button className="hidden lg:block">
          <a
            href={SyedYaamin_Resume}
            download="SyedYaamin_Resume.pdf"
            className="hidden lg:flex justify-center items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] p-2 xl:p-3 rounded-xl cursor-pointer text-[var(--font-color)]"
          >
            <FaDownload />
            <span>Resume</span>
          </a>
        </button>
      </div>

      {/* <=============== Mobile Menu ====================================> */}
      <div
        className={`fixed top-[4rem] left-0 right-0 z-40 bg-[var(--background-primary)] border-b border-gray-800 lg:hidden
    transition-all duration-300 ease-in-out overflow-hidden
    ${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"}`}
      >
        {/* Nav Items */}
        <ul className="flex flex-col gap-1 p-3">
          {[
            { to: "/", icon: <FaHome />, label: "Home" },
            { to: "/about", icon: <CgProfile />, label: "About" },
            { to: "/projects", icon: <GrProjects />, label: "Projects" },
            { to: "/contact", icon: <GrContact />, label: "Contact" },
          ].map(({ to, icon, label }) => (
            <li key={to} onClick={() => setOpen(false)}>
              <Link
                to={to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 relative
            ${
              isActive(to)
                ? "bg-[var(--accent)]/10 text-[var(--accent)] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-[3px] before:h-[18px] before:bg-[var(--accent)] before:rounded-r-full"
                : "text-gray-500 hover:bg-[var(--accent)]/8 hover:text-[var(--accent)]"
            }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0
            ${isActive(to) ? "bg-[var(--accent)]/15" : "bg-white/[0.04]"}`}
                >
                  {icon}
                </span>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Resume Button */}
        <div className="px-3 pb-4 pt-1 border-t border-gray-800">
          <a
            href={SyedYaamin_Resume}
            download="SyedYaamin_Resume.pdf"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--font-color)] rounded-xl text-sm font-bold tracking-wide transition-colors"
          >
            <FaDownload size={12} />
            Download Resume
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
