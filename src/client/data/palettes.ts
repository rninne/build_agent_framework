export interface ColourSwatch {
  name: string;
  hex: string;
}

export interface SeasonPalette {
  id: string;
  name: string;
  description: string;
  icon: string;
  sidebarColor: "green" | "orange" | "brown" | "blue";
  colours: ColourSwatch[];
}

export const seasonPalettes: SeasonPalette[] = [
  {
    id: "spring",
    name: "Spring Bloom",
    description: "Fresh pastels and vibrant greens inspired by new growth and blossoming flowers",
    icon: "tree-outline",
    sidebarColor: "green",
    colours: [
      { name: "Blossom Pink", hex: "#F4A7BB" },
      { name: "Leaf Green", hex: "#7BC67E" },
      { name: "Sky Lavender", hex: "#B8A9E8" },
      { name: "Buttercup", hex: "#FFD966" },
      { name: "Soft Mint", hex: "#A8E6CF" },
      { name: "Petal White", hex: "#FFF5F7" }
    ]
  },
  {
    id: "summer",
    name: "Summer Glow",
    description: "Warm, vibrant tones of golden sunsets, turquoise waters and coral reefs",
    icon: "circle-outline",
    sidebarColor: "orange",
    colours: [
      { name: "Sunset Coral", hex: "#FF6B6B" },
      { name: "Ocean Teal", hex: "#4ECDC4" },
      { name: "Golden Hour", hex: "#FFB347" },
      { name: "Deep Azure", hex: "#2C73D2" },
      { name: "Sand Dune", hex: "#F5E6CC" },
      { name: "Tropical Pink", hex: "#FF8FA3" }
    ]
  },
  {
    id: "autumn",
    name: "Autumn Harvest",
    description: "Rich earth tones with burnt oranges, deep reds and golden amber",
    icon: "layers-outline",
    sidebarColor: "brown",
    colours: [
      { name: "Burnt Sienna", hex: "#CC5A36" },
      { name: "Maple Gold", hex: "#D4A029" },
      { name: "Forest Moss", hex: "#5B7B3A" },
      { name: "Plum Wine", hex: "#722F55" },
      { name: "Warm Terracotta", hex: "#E07A5F" },
      { name: "Pumpkin Spice", hex: "#F4845F" }
    ]
  },
  {
    id: "winter",
    name: "Winter Frost",
    description: "Cool blues, crisp silvers and deep purples evoking icy landscapes and starlit nights",
    icon: "diamond-outline",
    sidebarColor: "blue",
    colours: [
      { name: "Midnight Blue", hex: "#1B2A4A" },
      { name: "Frost Silver", hex: "#C9D6DF" },
      { name: "Aurora Purple", hex: "#6C5CE7" },
      { name: "Ice Crystal", hex: "#E8F4FD" },
      { name: "Pine Deep", hex: "#2D5E4B" },
      { name: "Cranberry", hex: "#9B1D3C" }
    ]
  }
];
