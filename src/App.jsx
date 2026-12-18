import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";

export default function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    () => localStorage.getItem("sidebar-collapsed") === "true"
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const cursorGlowRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("sidebar-collapsed", isSidebarCollapsed);
    localStorage.setItem("sidebar-collapsed", String(isSidebarCollapsed));
  }, [isSidebarCollapsed]);

  useEffect(() => {
    document.body.classList.remove("light-mode");
    localStorage.removeItem("theme-light");
  }, []);

  useEffect(() => {
    if (typeof window.AOS !== "undefined") {
      window.AOS.init({
        duration: 800,
        once: true,
        easing: "ease-out-cubic",
      });
    } else {
      document.querySelectorAll("[data-aos]").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    }
  }, []);

  useEffect(() => {
    const handleScrollAndResize = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(percent);

      const scrollY = scrollTop + 120;
      const sectionNodes = document.querySelectorAll("main section[id]");
      let currentId = "home";
      sectionNodes.forEach((section) => {
        if (scrollY >= section.offsetTop) {
          currentId = section.getAttribute("id") || "home";
        }
      });
      setActiveSection(currentId);
    };

    handleScrollAndResize();
    window.addEventListener("scroll", handleScrollAndResize, { passive: true });
    window.addEventListener("resize", handleScrollAndResize);

    return () => {
      window.removeEventListener("scroll", handleScrollAndResize);
      window.removeEventListener("resize", handleScrollAndResize);
    };
  }, []);

  useEffect(() => {
    if (window.innerWidth <= 992) return undefined;

    document.body.classList.add("cursor-enabled");
    const handleMouseMove = (event) => {
      if (!cursorGlowRef.current) return;
      cursorGlowRef.current.style.left = `${event.clientX}px`;
      cursorGlowRef.current.style.top = `${event.clientY}px`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.body.classList.remove("cursor-enabled");
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        aria-hidden="true"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="cursor-glow" aria-hidden="true" ref={cursorGlowRef} />

      <Sidebar
        activeSection={activeSection}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        isMobileOpen={isMobileSidebarOpen}
        onOpenMobile={() => setIsMobileSidebarOpen(true)}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <main>
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </>
  );
}
