import React from "react";

const PageLoader = ({ home = false, hidden = false }) => (
  <div className={`${home ? "home-loader" : "page-loader"}${hidden ? " hidden" : ""}`}>
    <div className="modern-loader">
      <div className="loader-3d" aria-hidden="true">
        <div className="loader-ring ring-x" />
        <div className="loader-ring ring-y" />
        <div className="loader-cube">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <i key={n}>&lt;/&gt;</i>
          ))}
        </div>
      </div>
      <div className="modern-loader-head">
        <div className="modern-loader-title">
          <strong>Syed Yaamin</strong>
          <span>Fullstack Developer</span>
        </div>
      </div>
      <div className="modern-loader-body">
        <div className="modern-loader-track">
          <div className="modern-loader-bar" />
        </div>
        <div className="modern-loader-label">
          Compiling modules
          <span className="modern-loader-cursor" />
        </div>
      </div>
    </div>
  </div>
);

export default PageLoader;