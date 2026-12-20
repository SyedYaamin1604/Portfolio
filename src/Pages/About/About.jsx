import React, { useState, useEffect } from "react";
import image from "../../assets/SyedYaamin.png";
import "animate.css";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiExpress, SiMui, SiPostman } from "react-icons/si";
import { RiBootstrapFill } from "react-icons/ri";
import { FaAngular, FaArrowRight, FaGithub, FaReact } from "react-icons/fa";
import { FaJsSquare } from "react-icons/fa";
import { BiLogoTypescript } from "react-icons/bi";
import { IoLogoFirebase } from "react-icons/io5";
import { FaGitAlt } from "react-icons/fa6";
import { GoDotFill } from "react-icons/go";
import { Link } from "react-router-dom";
import { DiMongodb } from "react-icons/di";
import { TbBrandNodejs } from "react-icons/tb";

const About = () => {
  return (
    <>
      {/* Section 1 Start */}
      <div className="flex flex-col lg:flex-row lg:justify-between px-4 py-20 lg:mt-10 lg:mx-12 xl:px-28 items-center border-b-2 border-gray-500">
        <div className="reveal-left w-[250px] h-[250px] lg:w-[330px] lg:h-[330px] xl:w-[350px] xl:h-[350px] bg-gray-400/60 p-2 rounded-md flex justify-center items-center mt-10">
          <img
            className="w-[100%] h-[100%] rounded-lg"
            src={image}
            alt="SyedYaamin"
          />
        </div>
        <div className="reveal-right mt-16 flex flex-col justify-center lg:items-start items-center">
          <h3 className="reveal-top flex justify-center md:justify-start items-center gap-1 py-0.5 px-3 rounded-full border-2 border-[var(--accent)] text-[var(--accent)] bg-[#2B7BAA80] uppercase font-semibold w-fit text-sm md:text-base">
            <GoDotFill />
            Junior Full Stack Developer
          </h3>
          <h1 className="reveal-top text-[var(--font-color)] text-4xl lg:text-6xl font-bold italic mt-4 text-center lg:text-left">
            Hi, I'm Syed
            <br />
            <span className="text-[var(--accent)]">Yaamin.</span>
          </h1>
          <p className="reveal-bottom text-white text-xs md:text-base min-[450px]:w-[28rem] sm:w-[35rem] md:w-[36rem] xl:w-[38rem] text-center mt-3 lg:text-left">
            I’m a full-stack developer specializing in the MERN stack and
            Next.js, with experience in TypeScript, Tailwind and Angular
            production environments. I build secure REST APIs, clean data
            models, and polished, responsive interfaces for mobile and desktop.
          </p>
          <p className="reveal-bottom text-white md:text-base text-xs min-[450px]:w-[28rem] sm:w-[35rem] md:w-[36rem] xl:w-[38rem] text-center mt-3 lg:text-left">
            Over the past year, across agency and freelance work, I’ve delivered
            React websites, engineered a custom attendance portal, and
            contributed to a live Angular production project. I write clean,
            reusable code that works across modern browsers and devices.
          </p>
          <div className="reveal-bottom flex lg:justify-start justify-center items-center gap-3 mt-4">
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
                className="text-sm min-[510px]:text-[16px] bg-gray-600/60 py-3 px-4 rounded-md font-semibold hover:bg-gray-600/50 social-icon text-[var(--font-color)]"
                to={"/contact"}
              >
                Get in Touch
              </Link>
            </button>
          </div>
        </div>
      </div>
      {/* Section 1 End */}

      {/* Section 2 Start */}
      <div className="py-20 px-4 lg:px-20">
        <h1 className="reveal-top text-3xl text-center md:text-left md:text-4xl font-bold text-[var(--font-color)] pb-1 italic border-b-4 border-[var(--accent)] md:w-fit">
          Technical Expertise
        </h1>
        <p className="reveal-top mt-3 text-gray-400 text-center md:text-left">
          The tools and frameworks I use to bring ideas of life. I specialize in
          the modern Javascript ecosystem.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-10 mt-10 stagger-children">
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <DiMongodb className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">MongoDB</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <SiExpress className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Express JS</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <TbBrandNodejs className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Node JS</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <FaReact className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">React</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <RiNextjsFill className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">NextJS</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <FaAngular className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Angular</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <FaJsSquare className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">JavaScript</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <BiLogoTypescript className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">TypeScript</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <RiTailwindCssFill className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Tailwind</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <SiMui className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Material Ui</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <RiBootstrapFill className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">BootStrap</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <SiPostman className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Postman</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <IoLogoFirebase className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Firebase</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <FaGitAlt className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Git</h1>
          </div>
          <div className="reveal-bottom w-[150px] md:w-[240px] py-5 md:py-10 flex flex-col justify-center items-center gap-2 rounded-lg bg-[var(--background-secondary)] border-2 border-[var(--accent)] hover:border-none hover:bg-[var(--accent-hover)] text-[var(--accent)] hover:text-[var(--font-color)] cursor-pointer social-icon">
            <FaGithub className="text-4xl font-bold" />
            <h1 className="text2xl font-semibold">Github</h1>
          </div>
        </div>
      </div>
      {/* Section 2 End */}

      {/* Section 3 Start */}
      <div className="w-full bg-[var(--background-secondary)] px-6 py-14 sm:px-10 md:px-20 py-10">
        {/* Heading */}
        <h1
          className="reveal-top text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--font-color)]
                 italic border-b-4 border-[var(--accent)] pb-1
                 w-fit mx-auto md:mx-0"
        >
          Professional Journey
        </h1>

        {/* Timeline */}
        <div className="relative border-l-4 border-zinc-700 w-full mt-10 sm:pr-10">
          <div className="flex flex-col gap-12">
            {/* Experience 1 */}
            <div className="reveal-left relative flex flex-col md:flex-row md:justify-between md:items-start w-full pl-6 sm:pl-8 gap-4">
              {/* Dot */}
              <span className="absolute -left-[20px] sm:-left-[18px] top-1 text-3xl sm:text-4xl text-[var(--accent)]">
                <GoDotFill />
              </span>

              {/* Content */}
              <div className="flex flex-col gap-1">
                <h1 className="text-base sm:text-lg md:text-xl font-bold text-[var(--font-color)]">
                  Full Stack Developer
                </h1>
                <h3 className="uppercase text-[var(--accent)] font-medium text-xs sm:text-sm md:text-base">
                  Freelance Developer
                </h3>
                <p className="text-gray-400 text-sm sm:text-[15px] max-w-full md:max-w-[700px] mt-2 leading-relaxed">
                  I design and deliver responsive, high-fidelity brand websites
                  using React and TypeScript tailored to each client’s unique
                  identity, while also contributing to a live Angular production
                  project by building scalable components and writing clean,
                  maintainable code.
                </p>
              </div>

              {/* Date */}
              <span
                className="self-start md:self-auto text-[10px] sm:text-xs
                         text-[var(--font-color)] bg-[var(--accent-hover)]
                         border border-[var(--accent)] py-1 px-4
                         uppercase rounded-full whitespace-nowrap"
              >
                Dec 2025 - Current
              </span>
            </div>

            {/* Experience 2 */}
            <div className="reveal-right relative flex flex-col md:flex-row md:justify-between md:items-start w-full pl-6 sm:pl-8 gap-4">
              {/* Dot */}
              <span className="absolute -left-[20px] sm:-left-[18px] top-1 text-3xl sm:text-4xl text-zinc-600">
                <GoDotFill />
              </span>

              {/* Content */}
              <div className="flex flex-col gap-1">
                <h1 className="text-base sm:text-lg md:text-xl font-bold text-[var(--font-color)]">
                  Front End Developer Intern
                </h1>
                <h3 className="uppercase text-[var(--accent)] font-medium text-xs sm:text-sm md:text-base">
                  Onsite Digital Agency
                </h3>
                <p className="text-gray-400 text-sm sm:text-[15px] max-w-full md:max-w-[700px] mt-2 leading-relaxed">
                  During this internship, I focused on UI building and API
                  handling, developing two React-based websites according to
                  professional coding standards. Additionally, I developed an
                  attendance portal for the company, further strengthening my
                  hands-on experience with real-world project requirements.
                </p>
              </div>

              {/* Date */}
              <span
                className="self-start md:self-auto text-[10px] sm:text-xs
                         text-[var(--font-color)] border border-zinc-700
                         py-1 px-4 uppercase rounded-full whitespace-nowrap"
              >
                Sep 2025 - Dec 2025
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 End */}
    </>
  );
};

export default About;
