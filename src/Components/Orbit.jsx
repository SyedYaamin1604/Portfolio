import { FaReact, FaAngular, FaJsSquare } from "react-icons/fa";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { DiMongodb } from "react-icons/di";

const icons = [FaReact, RiNextjsFill, FaAngular, RiTailwindCssFill, DiMongodb, FaJsSquare];

const Orbit = () => (
  <div className="orbit" aria-hidden="true">
    {icons.map((Icon, i) => (
      <span key={i} style={{ "--i": i }}><Icon /></span>
    ))}
  </div>
);

export default Orbit;
