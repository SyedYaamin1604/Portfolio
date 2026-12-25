import { useState } from "react";
import { RiNextjsFill, RiTailwindCssFill, RiBootstrapFill } from "react-icons/ri";
import { SiExpress, SiMui, SiPostman } from "react-icons/si";
import { FaAngular, FaGithub, FaReact, FaJsSquare } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa6";
import { BiLogoTypescript } from "react-icons/bi";
import { IoLogoFirebase } from "react-icons/io5";
import { DiMongodb } from "react-icons/di";

const skills = [
  ["React", FaReact], ["Next.js", RiNextjsFill], ["Angular", FaAngular],
  ["TypeScript", BiLogoTypescript], ["JavaScript", FaJsSquare],
  ["Tailwind", RiTailwindCssFill], ["MongoDB", DiMongodb], ["Express", SiExpress],
  ["Firebase", IoLogoFirebase], ["MUI", SiMui], ["Bootstrap", RiBootstrapFill],
  ["Git", FaGitAlt], ["GitHub", FaGithub], ["Postman", SiPostman],
];

const Hex = ({ name, Icon, i }) => {
  const [on, setOn] = useState(false);
  return (
    <button type="button" className={`hex ${on ? "on" : ""}`} style={{ "--i": i }} onClick={() => setOn(!on)} aria-label={name}>
      <span className="hex-in">
        <span className="hex-face"><Icon /></span>
        <span className="hex-face hex-back">{name}</span>
      </span>
    </button>
  );
};

const SkillsHive = () => {
  const sizes = window.innerWidth < 640 ? [3, 2] : [5, 4];
  const rows = [];
  for (let start = 0, r = 0; start < skills.length; r++) {
    rows.push(skills.slice(start, start + sizes[r % 2]));
    start += sizes[r % 2];
  }
  return (
    <div className="hive">
      {rows.map((row, r) => (
        <div className="hive-row" key={r}>
          {row.map(([name, Icon], i) => (
            <Hex key={name} name={name} Icon={Icon} i={r * 2 + i} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default SkillsHive;
