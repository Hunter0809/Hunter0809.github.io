import React, { useEffect, useState } from "react";
import { Award, Medal, Microscope, GraduationCap, BookOpen, BriefcaseBusiness, FolderKanban, Moon, Newspaper, Sun, UserRound } from "lucide-react";
import "../css/Header.css";
import { hero, education, awards, scholarships, research, isSectionVisible } from "../siteConfig";
import useColorMode from "../hooks/useColorMode";

const NAV = [
  { id: "about", label: "About", icon: UserRound },
  { id: "news", label: "News", icon: Newspaper },
  { id: "publications", label: "Publications", icon: BookOpen },
  ...(research.length ? [{ id: "research", label: "Research", icon: Microscope }] : []),
  { id: "experience", label: "Experience", icon: BriefcaseBusiness },
  ...(isSectionVisible(education) ? [{ id: "education", label: "Education", icon: GraduationCap }] : []),
  { id: "projects", label: "Projects", icon: FolderKanban },
  ...(isSectionVisible(awards) ? [{ id: "awards", label: "Awards", icon: Award }] : []),
  ...(isSectionVisible(scholarships) ? [{ id: "scholarships", label: "Scholarships", icon: Medal }] : []),
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [colorMode, toggleColorMode] = useColorMode();
  const ModeIcon = colorMode === "dark" ? Sun : Moon;
  const modeLabel = colorMode === "dark" ? "Switch to light mode" : "Switch to dark mode";
  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY >= 20);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);
  useEffect(() => {
    const onKeyDown = event => { if (event.key === "Escape") setMenuOpen(false); };
    if (menuOpen) document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);
  const handleClick = (id) => {
    const target = id === "about" ? document.querySelector("#about .intro-text") : document.getElementById(id);
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
    setMenuOpen(false);
  };
  return (
    <header style={{ "--nav-count": NAV.length }} className={`header-wrapper ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}><div className="header-container">
      <button className="header-name brand-button" onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
        <img className="brand-logo" src={hero.brandLogo} alt={`${hero.name} logo`} />
      </button>
      <nav className={`header-nav ${menuOpen ? "show" : ""}`}>{NAV.map((item) => {
        const Icon = item.icon;
        return <button key={item.id} className="nav-item" onClick={() => handleClick(item.id)}><span className="nav-item-content"><Icon aria-hidden="true" />{item.label}</span></button>;
      })}</nav>
      <div className="header-actions">
        <button type="button" className="theme-toggle" aria-label={modeLabel} title={modeLabel} onClick={toggleColorMode}>
          <ModeIcon aria-hidden="true" size={19} strokeWidth={1.8} />
        </button>
        <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}><span className="bar bar1" /><span className="bar bar2" /><span className="bar bar3" /></button>
      </div>
    </div></header>
  );
}
