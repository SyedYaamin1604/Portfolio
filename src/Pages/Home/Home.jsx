import React, { useState, useEffect } from "react";
import image from "../../assets/SyedYaamin.png";
import pimage01 from "../../assets/onsitedesignlabs.jpeg";
import pimage02 from "../../assets/onsitedigitalagency.jpeg";
import "animate.css";
import { Link } from "react-router-dom";
import { GoDotFill } from "react-icons/go";
import {
  FaArrowRight,
  FaCode,
  FaEnvelope,
  FaReact,
} from "react-icons/fa";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { DiMongodb } from "react-icons/di";

const Home = () => {
  return (
    <>
      {/* Section 1 Start */}
      <div className="mt-10 lg:mt-16 xl:mt-20 min-h-[87vh] w-full flex flex-col-reverse md:flex-row justify-center items-center gap-6 md:gap-10 lg:gap-16 px-3 md:px-6 lg:px-10 xl:px-16 py-10">
        <div
          id="Left"
          className="reveal-left text-white flex flex-col justify-center items-center md:items-start gap-2 w-full lg:w-[600px] min-[520px]:w-[510px] mt-5"
        >
          <h3 className="reveal-left flex justify-center items-center gap-1 py-0.5 px-3 rounded-full border-2 border-[var(--accent)] text-[var(--accent)] bg-[#2B7BAA80] uppercase font-semibold">
            <GoDotFill />
            Available for Hire
          </h3>
          <h1 className="reveal-left text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-center md:text-left font-extrabold italic mt-4">
            Crafting <span className="text-[var(--accent)]">Digital</span>{" "}
            Experiences.
          </h1>
          <h2 className="reveal-left text-xl lg:text-2xl text-center lg:text-left font-semibold mt-2">
            Syed Yaamin — Fullstack Web Developer
          </h2>
          <p className="reveal-left w-full min-[510px]:text-[16px] min-[520px]:w-[510px] md:w-[400px] lg:w-[550px] text-[var(--font-color)] text-center md:text-left mt-2">
            I build complete web applications on the MERN stack (MongoDB,
            Express, React and Node.js), plus Next.js and TypeScript. From
            secure REST APIs and clean data models to polished, responsive
            interfaces, I turn ideas into scalable, user-friendly products.
          </p>
          <div className="reveal-left flex justify-center items-center gap-3 mt-4">
            <button>
              <Link
                className="text-sm min-[510px]:text-[16px] text-[var(--font-color)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] flex justify-center items-center gap-2 py-3 px-4 font-semibold rounded-md social-icon"
                to={"/projects"}
              >
                View My Work <FaArrowRight />
              </Link>
            </button>
            <button>
              <Link
                className="text-sm min-[510px]:text-[16px] bg-gray-600/60 py-3 px-4 rounded-md font-semibold hover:bg-gray-600/50 social-icon"
                to={"/contact"}
              >
                Get in Touch
              </Link>
            </button>
          </div>
        </div>
        <div
          id="Right"
          className="reveal-right max-w-[400px] bg-gray-400/60 rounded-md p-3 relative mt-6"
        >
          <img className="reveal-left rounded-xl" src={image} alt="SyedYaamin" />
          <div className="reveal-left text-white absolute bg-[var(--background-secondary)] flex justify-center items-center gap-3 p-3 rounded-md bottom-0 left-0 min-[510px]:-bottom-4 min-[510px]:-left-4">
            <span className="bg-[#2B7BAA80] text-[var(--accent)] p-2 rounded-sm">
              <FaCode className="text-xl" />
            </span>
            <span className="reveal-left flex flex-col justify-center items-start">
              <h2 className="text-xs text-gray-400 uppercase">Expertise</h2>
              <h1 className="text-sm font-semibold">NextJs & Tailwind</h1>
            </span>
          </div>
        </div>
      </div>
      {/* Section 1 End */}

      {/* Section 2 Start */}
      <div className="min-h-[100vh] py-16 px-3 sm:px-10 lg:p-16">
        <div className="flex justify-between items-center text-[var(--font-color)] border-b-2 border-b-gray-700 p-2">
          <div className="flex flex-col justify-start items-start gap-1">
            <h2 className="reveal-top uppercase text-[var(--accent)] font-semibold italic">
              Portfolio
            </h2>
            <h1 className="reveal-top text-2xl sm:text-3xl lg:text-4xl font-extrabold italic">
              Featured Work
            </h1>
          </div>
          <h3 className="reveal-top text-[var(--font-color)] hover:text-gray-200 cursor-pointer ">
            <Link
              className="reveal-top flex justify-center items-center gap-2"
              to={"/projects"}
            >
              All Projects <FaArrowRight />
            </Link>
          </h3>
        </div>
        <div className="w-full min-h-[60vh] mt-10 flex flex-wrap justify-center items-center gap-10">
          <div className="reveal-left w-[550px] min-h-[40vh] lg:h-[60vh] flex flex-col justify-start items-start gap-6 p-3 rounded-xl bg-[var(--background-secondary)] cursor-pointer social-icon">
            <img
              className="reveal-left h-[30vh] lg:h-[50vh] w-full rounded-xl opacity-80"
              src={pimage01}
              alt="Professional Work"
            />
            <div className="reveal-left flex justify-between items-start w-full">
              <span className="reveal-left flex flex-col justify-start items-start gap-1">
                <h1 className="text-[var(--font-color)] font-semibold">
                  Onsite Design Labs Portfolio
                </h1>
                <h2 className="text-gray-400 text-[14px]">
                  React | Tailwind | Framer Motion
                </h2>
              </span>
              <p className="reveal-left border-2 border-gray-400 text-[var(--font-color)] text-xs px-2">
                2025
              </p>
            </div>
          </div>
          <div className="reveal-right w-[550px] min-h-[40vh] lg:h-[60vh] flex flex-col justify-start items-start gap-6 p-3 rounded-xl bg-[var(--background-secondary)] cursor-pointer social-icon">
            <img
              className="reveal-right h-[30vh] lg:h-[50vh] w-full rounded-xl opacity-80"
              src={pimage02}
              alt="Professional Work"
            />
            <div className="reveal-right flex justify-between items-start w-full">
              <span className="reveal-right flex flex-col justify-start items-start gap-1">
                <h1 className="text-[var(--font-color)] font-semibold">
                  Onsite Digital Agency Portfolio
                </h1>
                <h2 className="text-gray-400 text-[14px]">
                  React | Tailwind |{" "}
                </h2>
              </span>
              <p className="reveal-right border-2 border-gray-400 text-[var(--font-color)] text-xs px-2">
                2025
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Section 2 End */}

      {/* Section 3 Start */}
      <div className="min-h-[70vh] p-10 bg-[var(--background-secondary)] w-full mt-10 flex flex-col justify-center items-center gap-5">
        <h2 className="reveal-top uppercase text-[var(--accent)] text-xl font-semibold italic text-center">
          Specialities
        </h2>
        <h1 className="reveal-top text-3xl md:text-4xl lg:text-5xl font-extrabold italic text-[var(--font-color)] text-center">
          Expertise & Skills
        </h1>
        <div className="flex flex-wrap justify-center items-center gap-8 mt-5 stagger-children">
          <div className="reveal-bottom w-[180px] py-7 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <DiMongodb className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">MongoDB</h1>
          </div>
          <div className="reveal-bottom w-[180px] py-7 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <RiNextjsFill className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">NextJS</h1>
          </div>
          <div className="reveal-bottom w-[180px] py-7 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <FaReact className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">React</h1>
          </div>
          <div className="reveal-bottom w-[180px] py-7 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <RiTailwindCssFill className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Tailwind</h1>
          </div>
        </div>
      </div>
      {/* Section 3 End */}

      {/* Section 4 Start */}
      <div className="p-2 lg:p-10 mt-10 min-h-[60vh] lg:min-h-[80vh] w-full flex flex-col justify-center items-center gap-5 text-center border-b-2 border-gray-700">
        <p className="reveal-top text-3xl text-[var(--accent)] p-4 rounded-full bg-[#2B7BAA80]">
          <FaEnvelope />
        </p>
        <h1 className="reveal-bottom capitalize text-[var(--font-color)] text-3xl lg:text-5xl italic font-bold lg:w-[550px] text-center">
          Lets build something extraordinary.
        </h1>
        <p className="reveal-bottom text-gray-400">
          Always open to new collaborations and exciting projects.
        </p>
        <div className="reveal-bottom">
          <Link
            className="px-6 py-3 text-lg font-semibold text-[var(--font-color)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-full social-icon inline-block"
            to={"/contact"}
          >
            Get in Touch
          </Link>
        </div>
      </div>
      {/* Section 4 End */}
    </>
  );
};

export default Home;
