import React from "react";
import { Card } from "@servicenow/react-components/Card";
import { CardHeader } from "@servicenow/react-components/CardHeader";
import { SeasonPalette as PaletteType } from "../data/palettes";
import "./SeasonPalette.css";

interface Props {
  palette: PaletteType;
}

export default function SeasonPalette({ palette }: Props) {
  return (
    <Card
      sidebar={{ color: palette.sidebarColor, variant: "primary" }}
      size="lg"
    >
      <CardHeader
        heading={{ label: palette.name, level: 3, size: "md" }}
        tagline={{ label: palette.id.toUpperCase(), icon: palette.icon }}
        caption={{ label: palette.description, lines: 2 }}
      />
      <div className="palette-swatches">
        {palette.colours.map((colour) => (
          <div key={colour.hex} className="palette-swatch">
            <div
              className="palette-swatch__colour"
              style={{ backgroundColor: colour.hex }}
            />
            <span className="palette-swatch__name">{colour.name}</span>
            <span className="palette-swatch__hex">{colour.hex}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
