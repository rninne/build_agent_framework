import React, { useRef, useState, useEffect, useCallback } from "react";
import "./App.css";
import ActionsDemo from "./sections/ActionsDemo";
import CardsDemo from "./sections/CardsDemo";
import DataDisplayDemo from "./sections/DataDisplayDemo";
import FeedbackDemo from "./sections/FeedbackDemo";
import FormsDemo from "./sections/FormsDemo";
import LayoutDemo from "./sections/LayoutDemo";
import NavigationDemo from "./sections/NavigationDemo";
import OverlaysDemo from "./sections/OverlaysDemo";

const SECTIONS = [
  { id: "actions", label: "Actions" },
  { id: "cards", label: "Cards" },
  { id: "data-display", label: "Data Display" },
  { id: "feedback", label: "Feedback" },
  { id: "forms", label: "Forms" },
  { id: "layout", label: "Layout" },
  { id: "navigation", label: "Navigation" },
  { id: "overlays", label: "Overlays" },
] as const;

export default function App() {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const contentRef = useRef<HTMLDivElement>(null);

  const scrollTo = useCallback((id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { root: container, rootMargin: "0px 0px -60% 0px", threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="ks-layout">
      <aside className="ks-sidebar">
        <h1 className="ks-sidebar__title">Kitchen Sink</h1>
        <ul className="ks-sidebar__nav">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <button
                className={`ks-sidebar__link${activeId === id ? " ks-sidebar__link--active" : ""}`}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <main className="ks-content" ref={contentRef}>
        <div ref={(el) => { sectionRefs.current["actions"] = el; }}><ActionsDemo /></div>
        <div ref={(el) => { sectionRefs.current["cards"] = el; }}><CardsDemo /></div>
        <div ref={(el) => { sectionRefs.current["data-display"] = el; }}><DataDisplayDemo /></div>
        <div ref={(el) => { sectionRefs.current["feedback"] = el; }}><FeedbackDemo /></div>
        <div ref={(el) => { sectionRefs.current["forms"] = el; }}><FormsDemo /></div>
        <div ref={(el) => { sectionRefs.current["layout"] = el; }}><LayoutDemo /></div>
        <div ref={(el) => { sectionRefs.current["navigation"] = el; }}><NavigationDemo /></div>
        <div ref={(el) => { sectionRefs.current["overlays"] = el; }}><OverlaysDemo /></div>
      </main>
    </div>
  );
}
