// import React, { useState, useEffect } from "react";
// import CaseStudyBg from "../../assets/casestudybg.png";
// import { IoClose, IoRocketSharp } from "react-icons/io5";
// import { Link, useParams } from "react-router-dom";

// // Onsite Design Labs Images
// import OnsiteDesignLabs1 from "../../assets/Onsite-Design-Labs(1).png";
// import OnsiteDesignLabs2 from "../../assets/Onsite-Design-Labs(2).png";
// import OnsiteDesignLabs3 from "../../assets/Onsite-Design-Labs(3).png";
// import OnsiteDesignLabs4 from "../../assets/Onsite-Design-Labs(4).png";
// import OnsiteDesignLabsArchitecturalDiagram from "../../assets/Onsite-Design-Labs-Architectural-Diagram.png";

// // Onsite Digital Agency Images
// import OnsiteDigitalAgency1 from "../../assets/Onsite-Digital-Agency(1).png";
// import OnsiteDigitalAgency2 from "../../assets/Onsite-Digital-Agency(2).png";
// // import OnsiteDigitalAgency3 from "../../assets/Onsite-Digital-Agency(3).png";
// import OnsiteDigitalAgency4 from "../../assets/Onsite-Digital-Agency(4).png";
// import OnsiteDigitalAgencyArchitecturalDiagram from "../../assets/Onsite-Digital-Agency-Architectural-Diagram.png";

// // Attendance Portal Images
// import AttendancePortal1 from "../../assets/Attendance-Portal(1).png";
// import AttendancePortal2 from "../../assets/Attendance-Portal(2).png";
// import AttendancePortal3 from "../../assets/Attendance-Portal(3).png";
// import AttendancePortal4 from "../../assets/Attendance-Portal(4).png";
// import AttendancePortalArchitecturalDiagram from "../../assets/Attendance-Portal-Architectural-Diagram.png";

// const Icon = ({ name, className = "", style = {} }) => (
//   <span
//     className={`material-symbols-outlined leading-none select-none ${className}`}
//     style={style}
//   >
//     {name}
//   </span>
// );

// const trendIcon = (trend) =>
//   trend === "star" ? "stars" : trend === "up" ? "trending_up" : "trending_down";

// const caseStudies = [
//   {
//     id: "onsite-design-lab",
//     title: "WordPress to React Migration",
//     subtitle:
//       "Rebuilding a onsite design lab's portfolio from a WordPress theme into a fully custom React application — faster, lighter, and entirely frontend.",
//     liveDemo: "https://whimsical-nasturtium-2465c6.netlify.app/",
//     meta: [
//       { label: "Role", value: "Frontend Developer" },
//       { label: "Type", value: "Migration Project" },
//       { label: "Platform", value: " Web App" },
//       { label: "Stack", value: "React, TailwindCSS, Email.JS" },
//     ],
//     challenge: {
//       description: [
//         "The client's portfolio website was running on WordPress with a pre-built theme. While functional, it came with significant limitations — slow page loads due to plugin bloat, inability to add custom animations, difficulty maintaining consistent design, and a dependency on a CMS that added unnecessary complexity for a purely static showcase.",
//         "The goal was to tear all of that out and replace it with a fast, custom-built React application that felt alive — with smooth transitions, modern layout, and no backend overhead.",
//       ],
//       painPoints: [
//         "Heavy WordPress theme with excessive plugin dependencies slowing performance",
//         "No custom animation support — static pages with zero interactive feel",
//         "Design inconsistencies across pages due to theme overrides and CSS conflicts",
//         "Contact form required server-side setup — unnecessary backend for a static portfolio",
//       ],
//     },
//     solutions: [
//       {
//         title: "Component Architecture",
//         desc: "Rebuilt every page section as a self-contained React component, making the codebase modular, readable, and easy to update.",
//       },
//       {
//         title: "Tailwind CSS Styling",
//         desc: "Replaced scattered CSS overrides with a consistent utility-first system — no more style conflicts, predictable spacing and colors throughout.",
//       },
//       {
//         title: "Framer Motion Animations",
//         desc: "Added scroll-triggered fade-ins, staggered list reveals, and smooth page transitions that made the portfolio feel premium and intentional.",
//       },
//       {
//         title: "EmailJS Integration",
//         desc: "Wired the contact form directly to EmailJS — no server required. Form submissions deliver straight to the client's inbox from the frontend alone.",
//       },
//     ],
//     solutionImage:
//       "https://lh3.googleusercontent.com/aida-public/AB6AXuDjWFB-nM7WIYpgifZPZcoAxn9diKjZMd9WKh0rPcRS9gIZW2qapilKeKP3nYdjZ7E5pAuBkV-tO4InsFbsY0KgEwUKTPIuPovdmgJ6vGQaJy6lnZ0K0ie2spcT3dSw5nPoYmssDyytfGCbypqZv4qbBIKLkKoxqV7uF_95tK3VrdgYCvRUKx2--pap71N_F4CLMvoHDOWFHt9LqAoJYWZ0J3KPiAlLeF5mAYF6eQPK4AlCcqLNqwZygVAhk-nZMLfnL8EJS44P1Yc",
//     stack: [
//       {
//         icon: "sdk",
//         title: "Framework",
//         desc: "React, Vite/CRA, React Router",
//       },
//       {
//         icon: "Palette",
//         title: "Styling",
//         desc: "TailwindCSS, PostCSS",
//       },
//       {
//         icon: "Animation",
//         title: "Motion & UX",
//         desc: "Framer Motion, Scroll Triggers",
//       },
//       {
//         icon: "Mail",
//         title: "Email",
//         desc: "Email JS, No Backend",
//       },
//       {
//         icon: "frame_source",
//         title: "Source",
//         desc: "Wordpress, Theme => (SPA)",
//       },
//     ],
//     results: [
//       {
//         label: "Performance",
//         value: "~70%",
//         sub: "Reduction in page weight",
//         trend: "up",
//       },
//       {
//         label: "Backend",
//         value: "0",
//         sub: "Fully serverless",
//         trend: "star",
//       },
//       {
//         label: "Control",
//         value: "100%",
//         sub: "Custom design control",
//         trend: "up",
//       },
//     ],
//     architecture: OnsiteDesignLabsArchitecturalDiagram,
//     gallery: [
//       {
//         alt: "Brand Ecosystem Mockup",
//         label: "Brand Ecosystem Mockup",
//         src: OnsiteDesignLabs1,
//       },
//       {
//         alt: "Strategic Design Roadmap",
//         label: "Strategic Design Roadmap",
//         src: OnsiteDesignLabs2,
//       },
//       {
//         alt: "Client Validation Panel",
//         label: "Client Validation Panel",
//         src: OnsiteDesignLabs3,
//       },
//       {
//         alt: "High-Conversion UI Components",
//         label: "High-Conversion UI Components",
//         src: OnsiteDesignLabs4,
//       },
//     ],
//     nextProject: {
//       label: "Up Next",
//       title: "Onsite Digital Agency Portfolio",
//       desc: "Rebuilding a digital agency's own portfolio site from a WordPress theme into a custom React SPA — complete with Framer Motion scroll animations and a React Bits Splash Cursor.",
//       link: "onsite-digital-agency",
//     },
//   },
//   {
//     id: "onsite-digital-agency",
//     title: "From WordPress Theme to a Custom React Portfolio",
//     subtitle:
//       "Ditching a generic WordPress theme in favour of a fully custom-coded React portfolio — with Framer Motion scroll animations and a React Bits Splash Cursor that makes every interaction feel alive.",
//     heroBg:
//       "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400&q=80",
//     liveDemo: "https://beamish-gumdrop-568857.netlify.app/",
//     meta: [
//       { label: "Role", value: "Designer & Developer" },
//       { label: "Duration", value: "2 Weeks (2024)" },
//       { label: "Platform", value: "React SPA / Firebase" },
//       {
//         label: "Tools",
//         value: "React, Framer Motion, React Bits, Tailwind CSS",
//       },
//     ],
//     challenge: {
//       description: [
//         "My previous portfolio ran on a pre-built WordPress theme — fast to set up, but impossible to make feel uniquely mine. Every section was constrained by the theme's layout, custom animations required fighting with CSS overrides, and the cursor, interactions, and personality of the site all felt borrowed rather than built.",
//         "As a frontend developer pitching to clients, a generic-looking portfolio actively works against you. The goal was to tear it down and build something that would demonstrate real technical ability the moment a visitor lands on the page — starting with the cursor itself.",
//       ],
//       painPoints: [
//         "WordPress theme locked layout — no creative freedom over structure or motion",
//         "Lighthouse Performance score of 48 on mobile due to unused theme CSS & plugins",
//         "No custom cursor or interaction layer — felt indistinguishable from any free template",
//         "Every style tweak required fighting theme specificity and plugin conflicts",
//         "No scroll animation system — sections appeared statically with zero visual hierarchy",
//       ],
//     },
//     solutions: [
//       {
//         title: "Full React Rebuild from Scratch",
//         desc: "Replaced the WordPress theme entirely with a hand-coded React SPA using Vite. Every component, layout, and style was written from scratch — no theme, no page builder, no constraints. React Router handles instant client-side navigation with zero full-page reloads.",
//       },
//       {
//         title: "Splash Cursor via React Bits",
//         desc: "Integrated the Splash Cursor component from React Bits as the very first thing a visitor experiences. The fluid, physics-based cursor splash replaces the default pointer and immediately signals that this portfolio is custom-built — setting expectations before a single section is read.",
//       },
//       {
//         title: "Framer Motion Scroll Animations",
//         desc: "Built a scroll animation system using Framer Motion's useInView and whileInView — every section fades and slides into view as the user scrolls down. Staggered delays on lists and grids create a natural reading rhythm that guides the eye without being distracting.",
//       },
//       {
//         title: "Tailwind + CSS Variables Design System",
//         desc: "Styled entirely with Tailwind CSS wired to CSS custom properties (--accent, --background-primary, etc.) so the entire colour scheme can be updated in one place. Clean, consistent spacing and typography across every breakpoint with zero stylesheet conflicts.",
//       },
//     ],
//     solutionImage:
//       "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
//     stack: [
//       {
//         icon: "web",
//         title: "Framework",
//         desc: "React 18 + Vite — fast HMR in dev, optimised production bundle",
//       },
//       {
//         icon: "animation",
//         title: "Framer Motion",
//         desc: "useInView, whileInView, viewport-triggered scroll animations with stagger",
//       },
//       {
//         icon: "mouse",
//         title: "React Bits",
//         desc: "Splash Cursor — physics-based fluid cursor splash on every pointer move",
//       },
//       {
//         icon: "palette",
//         title: "Styling",
//         desc: "Tailwind CSS + CSS custom properties for a consistent, themeable design system",
//       },
//       {
//         icon: "deployed_code",
//         title: "Replaced",
//         desc: "WordPress 6.x + pre-built theme + Elementor + 10 active plugins",
//       },
//     ],
//     architecture: OnsiteDigitalAgencyArchitecturalDiagram,
//     results: [
//       {
//         label: "Lighthouse Score",
//         value: "96",
//         sub: "Performance (was 48 on WordPress)",
//         trend: "up",
//       },
//       {
//         label: "Load Speed",
//         value: "0.9s",
//         sub: "First Contentful Paint on mobile",
//         trend: "up",
//       },
//       {
//         label: "Impression",
//         value: "100%",
//         sub: "Custom — no theme, no templates",
//         trend: "star",
//       },
//     ],
//     gallery: [
//       {
//         alt: "Hero section with Splash Cursor active — fluid pointer trail on dark background",
//         label: "Splash Cursor in Action",
//         src: OnsiteDigitalAgency1,
//       },
//       {
//         alt: "Work section sliding into view on scroll — Framer Motion whileInView stagger",
//         label: "Scroll Animations — Work Grid",
//         src: OnsiteDigitalAgency2,
//       },
//       {
//         alt: "About and skills section with staggered fade-in on scroll",
//         label: "About Section — Staggered Reveal",
//         src: OnsiteDigitalAgency3,
//       },
//       {
//         alt: "Lighthouse report showing 96 performance score after React migration",
//         label: "96 Lighthouse Score Post-Migration",
//         src: OnsiteDigitalAgency4,
//       },
//     ],
//     nextProject: {
//       label: "Up Next",
//       title: "Employee Attendance Portal",
//       desc: "A full-stack workplace attendance system — real-time check-in tracking, leave management, and manager dashboards built to replace manual spreadsheet workflows.",
//       link: "attendance-portal",
//     },
//   },
//   {
//     id: "attendance-portal",
//     title: "Attendance Portal — Complete Frontend Redesign",
//     subtitle:
//       "Transforming a dated, cluttered employee attendance system into a dark, modern interface — redesigned entirely in vanilla HTML, CSS, and JavaScript while seamlessly integrating with an existing PHP backend.",
//     heroBg:
//       "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1400&q=80",
//     meta: [
//       { label: "Role", value: "Frontend Developer" },
//       { label: "Duration", value: "2024" },
//       { label: "Platform", value: "Web App / PHP Backend" },
//       { label: "Tools", value: "HTML, CSS, JavaScript, PHP API" },
//     ],
//     challenge: {
//       description: [
//         "The client — a local SMB — had a fully functional employee attendance portal built on PHP, but the frontend was outdated, visually inconsistent, and difficult for staff to use. The UI was a patchwork of mismatched styles, hard-to-read tables, and no clear visual hierarchy. It worked, but it didn't inspire confidence.",
//         "My scope was purely frontend — the PHP backend and its API endpoints were already in place and not to be touched. The challenge was to completely strip and rebuild the visual layer: a dark, modern interface inspired by the Onsite Digital Agency aesthetic, wired up to the existing backend through clean JavaScript API calls.",
//       ],
//       painPoints: [
//         "Outdated UI with inconsistent styles, mismatched font sizes, and no visual hierarchy",
//         "No dark mode or modern design language — looked like a 2012 admin panel",
//         "Hard-to-scan attendance tables with poor contrast and no status indicators",
//         "No loading states or user feedback during API calls — actions felt broken",
//         "Completely non-responsive — unusable on mobile devices",
//       ],
//     },
//     solutions: [
//       {
//         title: "Dark, Modern UI Inspired by Onsite Agency",
//         desc: "Designed and built a completely new visual layer using pure HTML and CSS — dark backgrounds, clean typography, high-contrast status badges, and a consistent design language that matched the same aesthetic as the Onsite Digital Agency portfolio. Every screen was redesigned from scratch.",
//       },
//       {
//         title: "Vanilla JavaScript API Integration",
//         desc: "Wrote clean, modular JavaScript to handle all communication with the existing PHP backend endpoints — fetch calls for check-in/check-out, leave requests, and attendance records. Added proper loading states, error handling, and success feedback so every action felt responsive and trustworthy.",
//       },
//       {
//         title: "Readable Attendance Data UI",
//         desc: "Replaced cluttered legacy tables with redesigned data views — clear status indicators (Present, Absent, Late, On Leave) using colour-coded badges, better row spacing, and scannable layouts that let managers read attendance at a glance without squinting.",
//       },
//       {
//         title: "Responsive Layout",
//         desc: "Built the entire interface mobile-first using CSS Flexbox and Grid. Staff could now check in, view their records, and submit leave requests from any device — something the original portal made completely impossible.",
//       },
//     ],
//     solutionImage:
//       "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
//     stack: [
//       {
//         icon: "html",
//         title: "HTML",
//         desc: "Semantic, accessible markup — clean structure with no legacy framework bloat",
//       },
//       {
//         icon: "css",
//         title: "CSS",
//         desc: "Custom CSS with variables, Flexbox & Grid — dark theme, responsive at all breakpoints",
//       },
//       {
//         icon: "javascript",
//         title: "JavaScript",
//         desc: "Vanilla JS — fetch API calls to PHP endpoints, DOM manipulation, loading & error states",
//       },
//       {
//         icon: "api",
//         title: "PHP Backend",
//         desc: "Existing PHP backend — endpoints for attendance records, check-in/out, and leave management (not modified)",
//       },
//       {
//         icon: "table_chart",
//         title: "Data Views",
//         desc: "Redesigned attendance tables with status badges, filters, and readable row hierarchy",
//       },
//       {
//         icon: "deployed_code",
//         title: "Replaced",
//         desc: "Original dated frontend — mismatched styles, no responsiveness, no feedback states",
//       },
//     ],
//     architecture: AttendancePortalArchitecturalDiagram,
//     results: [
//       {
//         label: "Design",
//         value: "100%",
//         sub: "Custom dark UI — zero legacy styles remaining",
//         trend: "up",
//       },
//       {
//         label: "Usability",
//         value: "Mobile",
//         sub: "Fully responsive — works on all devices",
//         trend: "up",
//       },
//       {
//         label: "Client",
//         value: "5/5",
//         sub: "Approved on first review",
//         trend: "star",
//       },
//     ],
//     gallery: [
//       {
//         alt: "Unified Authentication Portal",
//         label: "Unified Authentication Portal",
//         src: AttendancePortal1,
//       },
//       {
//         alt: "Real-Time Attendance Intelligence",
//         label: "Real-Time Attendance Intelligence",
//         src: AttendancePortal2,
//       },
//       {
//         alt: "Mobile-First Time & Break Tracking",
//         label: "Mobile-First Time & Break Tracking",
//         src: AttendancePortal3,
//       },
//       {
//         alt: "Comprehensive Employee Profile Architecture",
//         label: "Comprehensive Employee Profile Architecture",
//         src: AttendancePortal4,
//       },
//     ],
//     nextProject: {
//       label: "Up Next",
//       title: "Onsite Design Labs",
//       desc: "Rebuilding a portfolio site from a WordPress theme into a custom React SPA — complete with Framer Motion scroll animations and a React Bits Splash Cursor.",
//       link: "onsite-design-lab",
//     },
//   },
// ];

// const SIDEBAR_LINKS = [
//   { href: "#challenge", label: "01. The Challenge" },
//   { href: "#solution", label: "02. The Solution" },
//   { href: "#architecture", label: "03. Tech Stack" },
//   { href: "#results", label: "04. Results" },
// ];

// const Casestudy = () => {
//   const { projectId } = useParams();

//   const [activeSection, setActiveSection] = useState("challenge");

//   const data = caseStudies.find((cs) => cs.id === projectId);

//   useEffect(() => {
//     [
//       {
//         id: "gf-icons",
//         href: "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap",
//       },
//     ].forEach(({ id, href }) => {
//       if (!document.getElementById(id)) {
//         const link = Object.assign(document.createElement("link"), {
//           id,
//           rel: "stylesheet",
//           href,
//         });
//         document.head.appendChild(link);
//       }
//     });

//     const handleScroll = () => {
//       ["challenge", "solution", "architecture", "results"].forEach((id) => {
//         const el = document.getElementById(id);
//         if (el && el.getBoundingClientRect().top <= 140) setActiveSection(id);
//       });
//     };
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   if (!data) {
//     return (
//       <div className="min-h-screen bg-[var(--background-primary)] flex flex-col items-center justify-center text-center px-4">
//         <h1 className="text-6xl md:text-8xl font-bold text-white/10 mb-4">
//           404
//         </h1>
//         <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
//           Case Study Not Found
//         </h2>
//         <p className="text-[#F9FAFB]/45 max-w-md mb-8">
//           The project you're looking for doesn't exist or has been moved. Check
//           the URL or head back to the projects gallery.
//         </p>
//         <Link
//           to="/projects"
//           className="px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold rounded-lg transition-all flex items-center gap-2"
//         >
//           <Icon name="arrow_back" /> Back to Projects
//         </Link>
//       </div>
//     );
//   }

//   const {
//     title,
//     subtitle,
//     liveDemo,
//     solutionImage,
//     meta,
//     challenge,
//     solutions,
//     stack,
//     results,
//     gallery,
//     nextProject,
//     architecture,
//   } = data;

//   return (
//     <div className="min-h-screen text-[#F9FAFB] antialiased bg-[var(--background-primary)]">
//       <main>
//         {/* ── HERO ── */}
//         <section className="w-full">
//           <div
//             className="relative h-[380px] sm:h-[480px] md:h-[560px] lg:h-[620px] w-full flex items-end bg-cover bg-center"
//             style={{
//               backgroundImage: `linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,1) 100%), url('${CaseStudyBg}')`,
//             }}
//           >
//             <div className="relative max-w-[1200px] mx-auto w-full px-4 sm:px-6 pb-8 sm:pb-12 lg:pb-16">
//               <div className="max-w-3xl">
//                 <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 border-2 border-[var(--accent)] text-[var(--accent)] bg-[#2B7BAA80]">
//                   Case Study
//                 </span>
//                 {/* FIX: Use dynamic title & subtitle from data */}
//                 <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-5 leading-tight">
//                   {title}
//                 </h1>
//                 <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/65 leading-relaxed mb-5 sm:mb-7 max-w-2xl">
//                   {subtitle}
//                 </p>
//                 <div className="flex flex-wrap gap-3">
//                   <a
//                     href={liveDemo}
//                     className="flex items-center gap-2 px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg font-bold text-sm sm:text-base bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-all active:scale-95"
//                   >
//                     <IoRocketSharp />
//                     <span>View Live Demo</span>
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ── META STATS ── */}
//         <section className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 py-5 sm:py-8">
//           <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-white/5 overflow-hidden bg-[var(--background-secondary)]">
//             {meta.map((m, i) => (
//               <div
//                 key={m.label}
//                 // FIX: className must be a string, not an array
//                 className={`flex flex-col gap-1 p-4 sm:p-5 lg:p-6 text-center border-white/5 ${
//                   i % 2 === 0 ? "border-r" : ""
//                 } ${i < 2 ? "border-b lg:border-b-0" : ""} lg:border-r lg:last:border-r-0`}
//               >
//                 <p className="text-[10px] sm:text-xs text-[#F9FAFB]/40 font-bold uppercase tracking-wider">
//                   {m.label}
//                 </p>
//                 <p
//                   className="text-sm sm:text-base lg:text-lg font-bold text-white"
//                   style={{ fontFamily: "'Space Grotesk', sans-serif" }}
//                 >
//                   {m.value}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* ── MAIN CONTENT ── */}
//         <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 flex flex-col lg:flex-row gap-6 lg:gap-12 py-8 lg:py-16">
//           {/* Sticky Sidebar — lg+ */}
//           <aside className="hidden lg:block w-44 xl:w-52 shrink-0">
//             <div className="sticky top-28 flex flex-col gap-3 border-l border-white/10 pl-5">
//               {SIDEBAR_LINKS.map((s) => {
//                 const isActive = activeSection === s.href.slice(1);
//                 return (
//                   <a
//                     key={s.href}
//                     href={s.href}
//                     className="text-xs xl:text-sm font-semibold transition-colors"
//                     style={{
//                       color: isActive
//                         ? "var(--accent, #3BB2F6)"
//                         : "rgba(249,250,251,0.35)",
//                     }}
//                     onMouseEnter={(e) => {
//                       if (!isActive) e.target.style.color = "#F9FAFB";
//                     }}
//                     onMouseLeave={(e) => {
//                       if (!isActive)
//                         e.target.style.color = "rgba(249,250,251,0.35)";
//                     }}
//                   >
//                     {s.label}
//                   </a>
//                 );
//               })}
//             </div>
//           </aside>

//           {/* Mobile pill nav */}
//           <div className="lg:hidden flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:-mx-6 sm:px-6">
//             {SIDEBAR_LINKS.map((s) => {
//               const isActive = activeSection === s.href.slice(1);
//               return (
//                 <a
//                   key={s.href}
//                   href={s.href}
//                   className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all"
//                   style={{
//                     background: isActive
//                       ? "var(--accent, #3BB2F6)"
//                       : "transparent",
//                     borderColor: isActive
//                       ? "var(--accent, #3BB2F6)"
//                       : "rgba(255,255,255,0.12)",
//                     color: isActive ? "#fff" : "rgba(249,250,251,0.45)",
//                   }}
//                 >
//                   {s.label}
//                 </a>
//               );
//             })}
//           </div>

//           <div className="flex-1 min-w-0 space-y-14 sm:space-y-20 lg:space-y-24">
//             {/* ── CHALLENGE ── */}
//             <section id="challenge" className="scroll-mt-24 lg:scroll-mt-32">
//               <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
//                 <div className="flex-1 min-w-0">
//                   <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
//                     <Icon name="error" className="text-[var(--accent)]" />
//                     The Challenge
//                   </h2>
//                   <div className="space-y-3 sm:space-y-4 text-[#F9FAFB]/55 leading-relaxed text-sm sm:text-base lg:text-lg">
//                     {challenge.description.map((p, i) => (
//                       <p key={i}>{p}</p>
//                     ))}
//                   </div>
//                 </div>
//                 <div className="w-full md:w-72 lg:w-80 xl:w-96 shrink-0 p-5 sm:p-8 rounded-xl border border-white/5 bg-[var(--background-secondary)]">
//                   <h4 className="font-bold mb-4 uppercase tracking-wider text-xs text-[var(--accent)]">
//                     Pain Points
//                   </h4>
//                   <ul className="space-y-3 sm:space-y-4">
//                     {challenge.painPoints.map((p) => (
//                       <li
//                         key={p}
//                         className="flex items-start gap-3 text-sm sm:text-base text-[#F9FAFB]/75"
//                       >
//                         <span className="text-red-400 mt-0.5 shrink-0 text-lg">
//                           <IoClose />
//                         </span>
//                         <span>{p}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </section>

//             {/* ── SOLUTION ── */}
//             <section id="solution" className="scroll-mt-24 lg:scroll-mt-32">
//               <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 flex items-center gap-2 sm:gap-3">
//                 <Icon name="auto_fix_high" className="text-[var(--accent)]" />
//                 The Solution
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
//                 <div className="space-y-4 sm:space-y-6">
//                   {solutions.map((s) => (
//                     <div
//                       key={s.title}
//                       className="p-5 sm:p-6 rounded-xl border border-white/5 bg-[var(--background-secondary)]"
//                     >
//                       <h3 className="text-base sm:text-xl font-bold mb-2 sm:mb-3">
//                         {s.title}
//                       </h3>
//                       <p className="text-sm sm:text-base text-[#F9FAFB]/55 leading-relaxed">
//                         {s.desc}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//                 <div
//                   className="rounded-xl overflow-hidden border border-white/5 min-h-[200px] sm:min-h-[260px] md:min-h-[300px] bg-cover bg-center"
//                   style={{ backgroundImage: `url('${solutionImage}')` }}
//                 />
//               </div>
//             </section>

//             {/* ── ARCHITECTURE ── */}
//             <section id="architecture" className="scroll-mt-24 lg:scroll-mt-32">
//               <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10">
//                 Architecture &amp; Tech Stack
//               </h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-12">
//                 {stack.map((s) => (
//                   <div
//                     key={s.title}
//                     className="p-5 sm:p-6 rounded-xl border border-white/5 bg-[var(--background-secondary)]"
//                   >
//                     <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 bg-[rgba(59,178,246,0.1)] text-[var(--accent)]">
//                       <Icon name={s.icon} className="text-lg sm:text-xl" />
//                     </div>
//                     <h4 className="font-bold mb-1.5 text-sm sm:text-base">
//                       {s.title}
//                     </h4>
//                     <p className="text-xs sm:text-sm text-[#F9FAFB]/40">
//                       {s.desc}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//               <div className="rounded-xl flex items-center justify-center min-h-[240px] sm:min-h-[320px] lg:min-h-[400px] bg-[#111418]">
//                 <img
//                   src={architecture}
//                   alt="Technical Architecture Diagram"
//                   className="w-full h-auto rounded-xl object-cover min-h-[240px] sm:min-h-[320px] lg:min-h-[400px] bg-[#111418]"
//                 />
//               </div>
//             </section>

//             {/* ── RESULTS ── */}
//             <section id="results" className="scroll-mt-24 lg:scroll-mt-32">
//               <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10">
//                 Quantifiable Results
//               </h2>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
//                 {results.map((r) => (
//                   <div
//                     key={r.label}
//                     className="flex flex-col gap-2 rounded-xl p-6 sm:p-8 border"
//                     style={{
//                       background: "rgba(59,178,246,0.06)",
//                       borderColor: "rgba(59,178,246,0.16)",
//                     }}
//                   >
//                     <p className="text-[#F9FAFB]/45 text-xs sm:text-sm font-medium uppercase tracking-wider">
//                       {r.label}
//                     </p>
//                     <p className="text-white text-3xl sm:text-4xl font-bold">
//                       {r.value}
//                     </p>
//                     <p className="text-[#0bda5e] text-xs sm:text-sm font-medium flex items-center gap-1">
//                       <Icon name={trendIcon(r.trend)} className="text-sm" />
//                       {r.sub}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               {/* Gallery */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
//                 {gallery.map((g) => (
//                   <div
//                     key={g.label}
//                     className="rounded-xl overflow-hidden border border-white/5 group relative cursor-pointer aspect-video" // 'aspect-video' or 'aspect-square' ensures same size
//                   >
//                     <img
//                       src={g.src}
//                       alt={g.alt}
//                       className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
//                       loading="lazy"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 sm:p-6">
//                       <p className="text-white font-bold text-sm sm:text-base">
//                         {g.label}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </section>
//           </div>
//         </div>
//       </main>

//       {/* ── FOOTER ── */}
//       <footer className="mt-14 sm:mt-20 border-t border-white/5 bg-[var(--background-secondary,rgba(23,23,23,0.3))]">
//         <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-20">
//           <a href={nextProject.href} className="group block">
//             <div className="flex flex-col items-center text-center">
//               <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4 text-[var(--accent)]">
//                 {nextProject.label}
//               </span>
//               <div className="relative inline-block max-w-full px-4">
//                 <h2 className="text-3xl sm:text-5xl lg:text-7xl font-bold transition-colors group-hover:text-[var(--accent)] break-words">
//                   {nextProject.title}
//                 </h2>
//                 <div className="h-0.5 w-0 group-hover:w-full transition-all duration-500 mx-auto mt-1 bg-[var(--accent)]" />
//               </div>
//               <p className="text-[#F9FAFB]/45 text-sm sm:text-base lg:text-xl max-w-xl mx-auto mt-4 sm:mt-6 px-4 leading-relaxed">
//                 {nextProject.desc}
//               </p>
//               <div className="mt-8 sm:mt-12 w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-white/10 flex items-center justify-center transition-all hover:bg-[var(--accent)] hover:border-[var(--accent)]">
//                 <Link
//                   to={`/case-study/${nextProject.link}`}
//                   className="flex jusify-center items-center cursor-pointer"
//                 >
//                   <Icon name="arrow_forward" className="text-xl sm:text-3xl" />
//                 </Link>
//               </div>
//             </div>
//           </a>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Casestudy;



import React, { useState, useEffect } from "react";
import CaseStudyBg from "../../assets/casestudybg.png";
import { IoClose, IoRocketSharp } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";

// Load every PNG in /assets once. A missing file returns undefined
// instead of crashing Vite with "Failed to resolve import".
const images = import.meta.glob("../../assets/*.png", {
  eager: true,
  import: "default",
});
const img = (name) => images[`../../assets/${name}`];

// Gallery helper: label doubles as alt text unless one is given
const shot = (label, file, alt = label) => ({ label, alt, src: img(file) });

const Icon = ({ name, className = "" }) => (
  <span
    className={`material-symbols-outlined leading-none select-none ${className}`}
  >
    {name}
  </span>
);

const trendIcon = (trend) =>
  trend === "star" ? "stars" : trend === "up" ? "trending_up" : "trending_down";

const caseStudies = [
  {
    id: "onsite-design-lab",
    title: "WordPress to React Migration",
    subtitle:
      "Rebuilding a onsite design lab's portfolio from a WordPress theme into a fully custom React application — faster, lighter, and entirely frontend.",
    liveDemo: "https://whimsical-nasturtium-2465c6.netlify.app/",
    meta: [
      { label: "Role", value: "Frontend Developer" },
      { label: "Type", value: "Migration Project" },
      { label: "Platform", value: "Web App" },
      { label: "Stack", value: "React, TailwindCSS, Email.JS" },
    ],
    challenge: {
      description: [
        "The client's portfolio website was running on WordPress with a pre-built theme. While functional, it came with significant limitations — slow page loads due to plugin bloat, inability to add custom animations, difficulty maintaining consistent design, and a dependency on a CMS that added unnecessary complexity for a purely static showcase.",
        "The goal was to tear all of that out and replace it with a fast, custom-built React application that felt alive — with smooth transitions, modern layout, and no backend overhead.",
      ],
      painPoints: [
        "Heavy WordPress theme with excessive plugin dependencies slowing performance",
        "No custom animation support — static pages with zero interactive feel",
        "Design inconsistencies across pages due to theme overrides and CSS conflicts",
        "Contact form required server-side setup — unnecessary backend for a static portfolio",
      ],
    },
    solutions: [
      {
        title: "Component Architecture",
        desc: "Rebuilt every page section as a self-contained React component, making the codebase modular, readable, and easy to update.",
      },
      {
        title: "Tailwind CSS Styling",
        desc: "Replaced scattered CSS overrides with a consistent utility-first system — no more style conflicts, predictable spacing and colors throughout.",
      },
      {
        title: "Framer Motion Animations",
        desc: "Added scroll-triggered fade-ins, staggered list reveals, and smooth page transitions that made the portfolio feel premium and intentional.",
      },
      {
        title: "EmailJS Integration",
        desc: "Wired the contact form directly to EmailJS — no server required. Form submissions deliver straight to the client's inbox from the frontend alone.",
      },
    ],
    solutionImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDjWFB-nM7WIYpgifZPZcoAxn9diKjZMd9WKh0rPcRS9gIZW2qapilKeKP3nYdjZ7E5pAuBkV-tO4InsFbsY0KgEwUKTPIuPovdmgJ6vGQaJy6lnZ0K0ie2spcT3dSw5nPoYmssDyytfGCbypqZv4qbBIKLkKoxqV7uF_95tK3VrdgYCvRUKx2--pap71N_F4CLMvoHDOWFHt9LqAoJYWZ0J3KPiAlLeF5mAYF6eQPK4AlCcqLNqwZygVAhk-nZMLfnL8EJS44P1Yc",
    stack: [
      { icon: "sdk", title: "Framework", desc: "React, Vite/CRA, React Router" },
      { icon: "palette", title: "Styling", desc: "TailwindCSS, PostCSS" },
      {
        icon: "animation",
        title: "Motion & UX",
        desc: "Framer Motion, Scroll Triggers",
      },
      { icon: "mail", title: "Email", desc: "Email JS, No Backend" },
      {
        icon: "frame_source",
        title: "Source",
        desc: "Wordpress, Theme => (SPA)",
      },
    ],
    results: [
      {
        label: "Performance",
        value: "~70%",
        sub: "Reduction in page weight",
        trend: "up",
      },
      { label: "Backend", value: "0", sub: "Fully serverless", trend: "star" },
      {
        label: "Control",
        value: "100%",
        sub: "Custom design control",
        trend: "up",
      },
    ],
    architecture: img("Onsite-Design-Labs-Architectural-Diagram.png"),
    gallery: [
      shot("Brand Ecosystem Mockup", "Onsite-Design-Labs(1).png"),
      shot("Strategic Design Roadmap", "Onsite-Design-Labs(2).png"),
      shot("Client Validation Panel", "Onsite-Design-Labs(3).png"),
      shot("High-Conversion UI Components", "Onsite-Design-Labs(4).png"),
    ],
    nextProject: {
      label: "Up Next",
      title: "Onsite Digital Agency Portfolio",
      desc: "Rebuilding a digital agency's own portfolio site from a WordPress theme into a custom React SPA — complete with Framer Motion scroll animations and a React Bits Splash Cursor.",
      link: "onsite-digital-agency",
    },
  },
  {
    id: "onsite-digital-agency",
    title: "From WordPress Theme to a Custom React Portfolio",
    subtitle:
      "Ditching a generic WordPress theme in favour of a fully custom-coded React portfolio — with Framer Motion scroll animations and a React Bits Splash Cursor that makes every interaction feel alive.",
    liveDemo: "https://beamish-gumdrop-568857.netlify.app/",
    meta: [
      { label: "Role", value: "Designer & Developer" },
      { label: "Duration", value: "2 Weeks (2024)" },
      { label: "Platform", value: "React SPA / Firebase" },
      {
        label: "Tools",
        value: "React, Framer Motion, React Bits, Tailwind CSS",
      },
    ],
    challenge: {
      description: [
        "My previous portfolio ran on a pre-built WordPress theme — fast to set up, but impossible to make feel uniquely mine. Every section was constrained by the theme's layout, custom animations required fighting with CSS overrides, and the cursor, interactions, and personality of the site all felt borrowed rather than built.",
        "As a frontend developer pitching to clients, a generic-looking portfolio actively works against you. The goal was to tear it down and build something that would demonstrate real technical ability the moment a visitor lands on the page — starting with the cursor itself.",
      ],
      painPoints: [
        "WordPress theme locked layout — no creative freedom over structure or motion",
        "Lighthouse Performance score of 48 on mobile due to unused theme CSS & plugins",
        "No custom cursor or interaction layer — felt indistinguishable from any free template",
        "Every style tweak required fighting theme specificity and plugin conflicts",
        "No scroll animation system — sections appeared statically with zero visual hierarchy",
      ],
    },
    solutions: [
      {
        title: "Full React Rebuild from Scratch",
        desc: "Replaced the WordPress theme entirely with a hand-coded React SPA using Vite. Every component, layout, and style was written from scratch — no theme, no page builder, no constraints. React Router handles instant client-side navigation with zero full-page reloads.",
      },
      {
        title: "Splash Cursor via React Bits",
        desc: "Integrated the Splash Cursor component from React Bits as the very first thing a visitor experiences. The fluid, physics-based cursor splash replaces the default pointer and immediately signals that this portfolio is custom-built — setting expectations before a single section is read.",
      },
      {
        title: "Framer Motion Scroll Animations",
        desc: "Built a scroll animation system using Framer Motion's useInView and whileInView — every section fades and slides into view as the user scrolls down. Staggered delays on lists and grids create a natural reading rhythm that guides the eye without being distracting.",
      },
      {
        title: "Tailwind + CSS Variables Design System",
        desc: "Styled entirely with Tailwind CSS wired to CSS custom properties (--accent, --background-primary, etc.) so the entire colour scheme can be updated in one place. Clean, consistent spacing and typography across every breakpoint with zero stylesheet conflicts.",
      },
    ],
    solutionImage:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
    stack: [
      {
        icon: "web",
        title: "Framework",
        desc: "React 18 + Vite — fast HMR in dev, optimised production bundle",
      },
      {
        icon: "animation",
        title: "Framer Motion",
        desc: "useInView, whileInView, viewport-triggered scroll animations with stagger",
      },
      {
        icon: "mouse",
        title: "React Bits",
        desc: "Splash Cursor — physics-based fluid cursor splash on every pointer move",
      },
      {
        icon: "palette",
        title: "Styling",
        desc: "Tailwind CSS + CSS custom properties for a consistent, themeable design system",
      },
      {
        icon: "deployed_code",
        title: "Replaced",
        desc: "WordPress 6.x + pre-built theme + Elementor + 10 active plugins",
      },
    ],
    architecture: img("Onsite-Digital-Agency-Architectural-Diagram.png"),
    results: [
      {
        label: "Lighthouse Score",
        value: "96",
        sub: "Performance (was 48 on WordPress)",
        trend: "up",
      },
      {
        label: "Load Speed",
        value: "0.9s",
        sub: "First Contentful Paint on mobile",
        trend: "up",
      },
      {
        label: "Impression",
        value: "100%",
        sub: "Custom — no theme, no templates",
        trend: "star",
      },
    ],
    gallery: [
      shot(
        "Splash Cursor in Action",
        "Onsite-Digital_Agency(1).png",
        "Hero section with Splash Cursor active — fluid pointer trail on dark background"
      ),
      shot(
        "Scroll Animations — Work Grid",
        "Onsite-Digital-Agency(2).png",
        "Work section sliding into view on scroll — Framer Motion whileInView stagger"
      ),
      shot(
        "About Section — Staggered Reveal",
        "Onsite-Digital-Agency(3).png",
        "About and skills section with staggered fade-in on scroll"
      ),
      shot(
        "96 Lighthouse Score Post-Migration",
        "Onsite-Digital-Agency(4).png",
        "Lighthouse report showing 96 performance score after React migration"
      ),
    ],
    nextProject: {
      label: "Up Next",
      title: "Employee Attendance Portal",
      desc: "A full-stack workplace attendance system — real-time check-in tracking, leave management, and manager dashboards built to replace manual spreadsheet workflows.",
      link: "attendance-portal",
    },
  },
  {
    id: "attendance-portal",
    title: "Attendance Portal — Complete Frontend Redesign",
    subtitle:
      "Transforming a dated, cluttered employee attendance system into a dark, modern interface — redesigned entirely in vanilla HTML, CSS, and JavaScript while seamlessly integrating with an existing PHP backend.",
    meta: [
      { label: "Role", value: "Frontend Developer" },
      { label: "Duration", value: "2024" },
      { label: "Platform", value: "Web App / PHP Backend" },
      { label: "Tools", value: "HTML, CSS, JavaScript, PHP API" },
    ],
    challenge: {
      description: [
        "The client — a local SMB — had a fully functional employee attendance portal built on PHP, but the frontend was outdated, visually inconsistent, and difficult for staff to use. The UI was a patchwork of mismatched styles, hard-to-read tables, and no clear visual hierarchy. It worked, but it didn't inspire confidence.",
        "My scope was purely frontend — the PHP backend and its API endpoints were already in place and not to be touched. The challenge was to completely strip and rebuild the visual layer: a dark, modern interface inspired by the Onsite Digital Agency aesthetic, wired up to the existing backend through clean JavaScript API calls.",
      ],
      painPoints: [
        "Outdated UI with inconsistent styles, mismatched font sizes, and no visual hierarchy",
        "No dark mode or modern design language — looked like a 2012 admin panel",
        "Hard-to-scan attendance tables with poor contrast and no status indicators",
        "No loading states or user feedback during API calls — actions felt broken",
        "Completely non-responsive — unusable on mobile devices",
      ],
    },
    solutions: [
      {
        title: "Dark, Modern UI Inspired by Onsite Agency",
        desc: "Designed and built a completely new visual layer using pure HTML and CSS — dark backgrounds, clean typography, high-contrast status badges, and a consistent design language that matched the same aesthetic as the Onsite Digital Agency portfolio. Every screen was redesigned from scratch.",
      },
      {
        title: "Vanilla JavaScript API Integration",
        desc: "Wrote clean, modular JavaScript to handle all communication with the existing PHP backend endpoints — fetch calls for check-in/check-out, leave requests, and attendance records. Added proper loading states, error handling, and success feedback so every action felt responsive and trustworthy.",
      },
      {
        title: "Readable Attendance Data UI",
        desc: "Replaced cluttered legacy tables with redesigned data views — clear status indicators (Present, Absent, Late, On Leave) using colour-coded badges, better row spacing, and scannable layouts that let managers read attendance at a glance without squinting.",
      },
      {
        title: "Responsive Layout",
        desc: "Built the entire interface mobile-first using CSS Flexbox and Grid. Staff could now check in, view their records, and submit leave requests from any device — something the original portal made completely impossible.",
      },
    ],
    solutionImage:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
    stack: [
      {
        icon: "html",
        title: "HTML",
        desc: "Semantic, accessible markup — clean structure with no legacy framework bloat",
      },
      {
        icon: "css",
        title: "CSS",
        desc: "Custom CSS with variables, Flexbox & Grid — dark theme, responsive at all breakpoints",
      },
      {
        icon: "javascript",
        title: "JavaScript",
        desc: "Vanilla JS — fetch API calls to PHP endpoints, DOM manipulation, loading & error states",
      },
      {
        icon: "api",
        title: "PHP Backend",
        desc: "Existing PHP backend — endpoints for attendance records, check-in/out, and leave management (not modified)",
      },
      {
        icon: "table_chart",
        title: "Data Views",
        desc: "Redesigned attendance tables with status badges, filters, and readable row hierarchy",
      },
      {
        icon: "deployed_code",
        title: "Replaced",
        desc: "Original dated frontend — mismatched styles, no responsiveness, no feedback states",
      },
    ],
    architecture: img("Attendance-Portal-Architectural-Diagram.png"),
    results: [
      {
        label: "Design",
        value: "100%",
        sub: "Custom dark UI — zero legacy styles remaining",
        trend: "up",
      },
      {
        label: "Usability",
        value: "Mobile",
        sub: "Fully responsive — works on all devices",
        trend: "up",
      },
      {
        label: "Client",
        value: "5/5",
        sub: "Approved on first review",
        trend: "star",
      },
    ],
    gallery: [
      shot("Unified Authentication Portal", "Attendance-Portal(1).png"),
      shot("Real-Time Attendance Intelligence", "Attendance-Portal(2).png"),
      shot("Mobile-First Time & Break Tracking", "Attendance-Portal(3).png"),
      shot(
        "Comprehensive Employee Profile Architecture",
        "Attendance-Portal(4).png"
      ),
    ],
    nextProject: {
      label: "Up Next",
      title: "Onsite Design Labs",
      desc: "Rebuilding a portfolio site from a WordPress theme into a custom React SPA — complete with Framer Motion scroll animations and a React Bits Splash Cursor.",
      link: "onsite-design-lab",
    },
  },
];

const SECTIONS = [
  { id: "challenge", label: "01. The Challenge" },
  { id: "solution", label: "02. The Solution" },
  { id: "architecture", label: "03. Tech Stack" },
  { id: "results", label: "04. Results" },
];

const ICONS_HREF =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap";

const Casestudy = () => {
  const { projectId } = useParams();
  const [activeSection, setActiveSection] = useState("challenge");
  const data = caseStudies.find((cs) => cs.id === projectId);

  // Load icon font once
  useEffect(() => {
    if (document.getElementById("gf-icons")) return;
    const link = document.createElement("link");
    link.id = "gf-icons";
    link.rel = "stylesheet";
    link.href = ICONS_HREF;
    document.head.appendChild(link);
  }, []);

  // Reset scroll + highlight when switching case studies
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveSection("challenge");
  }, [projectId]);

  // Highlight the section currently in view
  useEffect(() => {
    const onScroll = () => {
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) setActiveSection(id);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen bg-[var(--background-primary)] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold text-white/10 mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Case Study Not Found
        </h2>
        <p className="text-[#F9FAFB]/45 max-w-md mb-8">
          The project you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/projects"
          className="px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold rounded-lg transition-all flex items-center gap-2"
        >
          <Icon name="arrow_back" /> Back to Projects
        </Link>
      </div>
    );
  }

  const {
    title,
    subtitle,
    liveDemo,
    solutionImage,
    meta,
    challenge,
    solutions,
    stack,
    results,
    gallery,
    nextProject,
    architecture,
  } = data;

  const card =
    "p-5 sm:p-6 rounded-xl border border-white/5 bg-[var(--background-secondary)]";

  return (
    <div className="min-h-screen text-[#F9FAFB] antialiased bg-[var(--background-primary)]">
      <main>
        {/* HERO */}
        <section
          className="relative h-[380px] sm:h-[480px] md:h-[560px] lg:h-[620px] w-full flex items-end bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,1) 100%), url('${CaseStudyBg}')`,
          }}
        >
          <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 pb-8 sm:pb-12 lg:pb-16">
            <div className="max-w-3xl reveal-top">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 border-2 border-[var(--accent)] text-[var(--accent)] bg-[#2B7BAA80]">
                Case Study
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-5 leading-tight">
                {title}
              </h1>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/65 leading-relaxed mb-5 sm:mb-7 max-w-2xl">
                {subtitle}
              </p>
              {liveDemo && (
                <a
                  href={liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg font-bold text-sm sm:text-base bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-all active:scale-95"
                >
                  <IoRocketSharp />
                  <span>View Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* META */}
        <section className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 py-5 sm:py-8">
          <div className="stagger-children grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-white/5 overflow-hidden bg-[var(--background-secondary)]">
            {meta.map((m, i) => (
              <div
                key={m.label}
                className={`fade-reveal flex flex-col gap-1 p-4 sm:p-5 lg:p-6 text-center border-white/5 ${
                  i % 2 === 0 ? "border-r" : ""
                } ${i < 2 ? "border-b lg:border-b-0" : ""} lg:border-r lg:last:border-r-0`}
              >
                <p className="text-[10px] sm:text-xs text-[#F9FAFB]/40 font-bold uppercase tracking-wider">
                  {m.label}
                </p>
                <p
                  className="text-sm sm:text-base lg:text-lg font-bold text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* MAIN */}
        <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 flex flex-col lg:flex-row gap-6 lg:gap-12 py-8 lg:py-16">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-44 xl:w-52 shrink-0">
            <div className="sticky top-28 flex flex-col gap-3 border-l border-white/10 pl-5">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`text-xs xl:text-sm font-semibold transition-colors hover:text-[#F9FAFB] ${
                    activeSection === s.id
                      ? "text-[var(--accent)]"
                      : "text-[#F9FAFB]/35"
                  }`}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </aside>

          {/* Mobile pill nav */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:-mx-6 sm:px-6">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeSection === s.id
                    ? "bg-[var(--accent)] border-[var(--accent)] text-white"
                    : "border-white/10 text-[#F9FAFB]/45"
                }`}
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="flex-1 min-w-0 space-y-14 sm:space-y-20 lg:space-y-24">
            {/* CHALLENGE */}
            <section id="challenge" className="scroll-mt-24 lg:scroll-mt-32">
              <div className="reveal-left flex flex-col md:flex-row gap-8 lg:gap-12">
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                    <Icon name="error" className="text-[var(--accent)]" />
                    The Challenge
                  </h2>
                  <div className="space-y-3 sm:space-y-4 text-[#F9FAFB]/55 leading-relaxed text-sm sm:text-base lg:text-lg">
                    {challenge.description.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
                <div className="w-full md:w-72 lg:w-80 xl:w-96 shrink-0 p-5 sm:p-8 rounded-xl border border-white/5 bg-[var(--background-secondary)]">
                  <h4 className="font-bold mb-4 uppercase tracking-wider text-xs text-[var(--accent)]">
                    Pain Points
                  </h4>
                  <ul className="space-y-3 sm:space-y-4">
                    {challenge.painPoints.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#F9FAFB]/75"
                      >
                        <IoClose className="text-red-400 mt-0.5 shrink-0 text-lg" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* SOLUTION */}
            <section id="solution" className="scroll-mt-24 lg:scroll-mt-32">
              <h2 className="reveal-top text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 flex items-center gap-2 sm:gap-3">
                <Icon name="auto_fix_high" className="text-[var(--accent)]" />
                The Solution
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
                <div className="stagger-children space-y-4 sm:space-y-6">
                  {solutions.map((s) => (
                    <div key={s.title} className={`fade-reveal ${card}`}>
                      <h3 className="text-base sm:text-xl font-bold mb-2 sm:mb-3">
                        {s.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#F9FAFB]/55 leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <div
                  className="rounded-xl overflow-hidden border border-white/5 min-h-[200px] sm:min-h-[260px] md:min-h-[300px] bg-cover bg-center"
                  style={{ backgroundImage: `url('${solutionImage}')` }}
                />
              </div>
            </section>

            {/* ARCHITECTURE */}
            <section id="architecture" className="scroll-mt-24 lg:scroll-mt-32">
              <h2 className="reveal-top text-2xl sm:text-3xl font-bold mb-6 sm:mb-10">
                Architecture &amp; Tech Stack
              </h2>
              <div className="stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-12">
                {stack.map((s) => (
                  <div key={s.title} className={`fade-reveal ${card}`}>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 bg-[rgba(59,178,246,0.1)] text-[var(--accent)]">
                      <Icon name={s.icon} className="text-lg sm:text-xl" />
                    </div>
                    <h4 className="font-bold mb-1.5 text-sm sm:text-base">
                      {s.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#F9FAFB]/40">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
              {architecture && (
                <img
                  src={architecture}
                  alt="Technical Architecture Diagram"
                  className="w-full h-auto rounded-xl bg-[#111418]"
                />
              )}
            </section>

            {/* RESULTS */}
            <section id="results" className="scroll-mt-24 lg:scroll-mt-32">
              <h2 className="reveal-top text-2xl sm:text-3xl font-bold mb-6 sm:mb-10">
                Quantifiable Results
              </h2>
              <div className="stagger-children grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
                {results.map((r) => (
                  <div
                    key={r.label}
                    className={`fade-reveal flex flex-col gap-2 rounded-xl p-6 sm:p-8 border bg-[rgba(59,178,246,0.06)] border-[rgba(59,178,246,0.16)]`}
                  >
                    <p className="text-[#F9FAFB]/45 text-xs sm:text-sm font-medium uppercase tracking-wider">
                      {r.label}
                    </p>
                    <p className="text-white text-3xl sm:text-4xl font-bold">
                      {r.value}
                    </p>
                    <p className="text-[#0bda5e] text-xs sm:text-sm font-medium flex items-center gap-1">
                      <Icon name={trendIcon(r.trend)} className="text-sm" />
                      {r.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="stagger-children grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {gallery
                  .filter((g) => g.src)
                  .map((g) => (
                    <div
                      key={g.label}
                      className={`fade-reveal rounded-xl overflow-hidden border border-white/5 group relative cursor-pointer aspect-video`}
                    >
                      <img
                        src={g.src}
                        alt={g.alt}
                        loading="lazy"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 sm:p-6">
                        <p className="text-white font-bold text-sm sm:text-base">
                          {g.label}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* FOOTER — Up Next */}
      <footer className="mt-14 sm:mt-20 border-t border-white/5 bg-[var(--background-secondary,rgba(23,23,23,0.3))]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <Link
            to={`/case-study/${nextProject.link}`}
            className="group flex flex-col items-center text-center reveal-bottom"
          >
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4 text-[var(--accent)]">
              {nextProject.label}
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-7xl font-bold px-4 break-words transition-colors group-hover:text-[var(--accent)]">
              {nextProject.title}
            </h2>
            <div className="h-0.5 w-0 group-hover:w-full transition-all duration-500 mt-1 bg-[var(--accent)]" />
            <p className="text-[#F9FAFB]/45 text-sm sm:text-base lg:text-xl max-w-xl mt-4 sm:mt-6 px-4 leading-relaxed">
              {nextProject.desc}
            </p>
            <div className="mt-8 sm:mt-12 w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-white/10 flex items-center justify-center transition-all group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)]">
              <Icon name="arrow_forward" className="text-xl sm:text-3xl" />
            </div>
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default Casestudy;