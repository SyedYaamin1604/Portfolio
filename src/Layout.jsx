import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom"; // Add useLocation here
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import PageLoader from "./Components/Loader";
import useScrollReveal from "./Hooks/useScrollReveal";
import Backdrop from "./Components/Backdrop";
import useTilt3D from "./Hooks/useTilt3D";
import "animate.css";
import "./index.css";

const FADE_MS = 500;

const durationFor = (path) => (path === "/" ? 3000 : 2000);

const Layout = () => {
  const { pathname } = useLocation();
  // "loading" -> page hidden behind the loader, "revealing" -> page mounts and loader fades
  const [phase, setPhase] = useState("loading");
  const duration = durationFor(pathname);

  useEffect(() => {
    setPhase("loading");
    const timer = setTimeout(() => setPhase("revealing"), duration);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (phase !== "revealing") return;
    const timer = setTimeout(() => setPhase("done"), duration + FADE_MS);
    return () => clearTimeout(timer);
  }, [phase, pathname]);

  useTilt3D();
  useScrollReveal(phase !== "loading", pathname, phase);

  useEffect(() => {
    const scrollElem = document.getElementById("div");
    if (scrollElem) {
      scrollElem.scrollTo(0, 0);
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  const loading = phase === "loading";
  const reveal = phase === "revealing" || phase === "done";

  return (
    <div id="div" className="bg-fixed bg-center">
      <div className="bg-[var(--background-primary)] min-h-[100vh]">
        <Backdrop />
        <div className="scroll-bar" />
        <Navbar />
        {loading ? <PageLoader home={pathname === "/"} /> : <div key={pathname} className="page-3d">
          <Outlet />
        </div>}
        {reveal && !loading && <Footer />}
        {phase !== "done" && (
          <PageLoader home={pathname === "/"} hidden={!loading} />
        )}
      </div>
    </div>
  );
};

export default Layout;