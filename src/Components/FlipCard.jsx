import { useState } from "react";
import { Link } from "react-router-dom";

const FlipCard = ({ image, title, tech, year }) => {
  const [on, setOn] = useState(false);
  return (
    <div className={`flip ${on ? "on" : ""}`} onClick={() => setOn(!on)}>
      <div className="flip-in">
        <div className="flip-face">
          <img src={image} alt={title} />
          <strong>{title}</strong>
        </div>
        <div className="flip-face flip-rear">
          <strong>{title}</strong>
          <span>{tech}</span>
          <span>{year}</span>
          <Link to="/projects" onClick={(e) => e.stopPropagation()}>View project</Link>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
