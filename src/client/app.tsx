import React from "react";
import SeasonPalette from "./components/SeasonPalette";
import { seasonPalettes } from "./data/palettes";
import "./app.css";

export default function App() {
  return (
    <div className="colour-showcase">
      <header className="colour-showcase__header">
        <h1 className="colour-showcase__title">Component Library</h1>
        <p className="colour-showcase__subtitle">
          Choose a seasonal colour scheme to establish the foundation for your
          design system. Each palette provides a harmonious set of colours for
          backgrounds, text, accents, and interactive elements.
        </p>
      </header>
      <div className="colour-showcase__grid">
        {seasonPalettes.map((palette) => (
          <SeasonPalette key={palette.id} palette={palette} />
        ))}
      </div>
    </div>
  );
}
