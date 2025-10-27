export interface ElementData {
  Table_Row: string;
  Table_Column: string;
  Name: string;
  Symbol: string;
  Element_Category: string;
  Appearance: string;
  Phase: string;
  Discover_By: string;
  Named_By: string;
  Atomic_Number: string;
  Atomic_Weight: string;
  Density: string;
  Melting_Point: string;
  Boiling_Point: string;
  Atomic_Radius: string;
  Covalent_Radius: string;
  Molar_Heat: string;
  Specific_Volume: string;
  Specific_Heat: string;
  Heat_Fusion: string;
  Heat_Evaporation: string;
  Electron_Affinity: string;
  Thermal_Conductivity: string;
  Pauling_Electronegativity: string;
  Ionisation_Energy: string;
  Oxidation_States: string;
  Electronic_Configuration: string;
  Electron_Configuration_Semantic: string;
  Lattice: string;
  Lattice_Constant: string;
  xpos: string;
  ypos: string;
  wxpos: string;
  wypos: string;
  Shells: string;
  cpk_hex: string;
  Block: string;
  Summary: string;
}

export const ELEMENT_COLOR_MAP: Record<string, string> = {
  "Metalloids": "element-metalloids",
  "Nonmetals": "element-nonmetals",
  "Halogens": "element-halogens",
  "Noble gases": "element-noble-gases",
  "Alkali metals": "element-alkali-metals",
  "Alkaline earth metals": "element-alkaline-earth-metals",
  "Lanthanoids": "element-lanthanoids",
  "Transition metals": "element-transition-metals",
  "Post-transition metals": "element-post-transition-metals",
  "Actinoids": "element-actinoids",
};
