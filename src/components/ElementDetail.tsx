import { ElementData, ELEMENT_COLOR_MAP } from "@/types/element";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface ElementDetailProps {
  element: ElementData | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ElementDetail = ({ element, isOpen, onClose }: ElementDetailProps) => {
  if (!element) return null;

  const categoryClass = ELEMENT_COLOR_MAP[element.Element_Category] || "bg-secondary";

  const properties = [
    { label: "Atomic Number", value: element.Atomic_Number },
    { label: "Symbol", value: element.Symbol },
    { label: "Name", value: element.Name },
    { label: "Element Category", value: element.Element_Category },
    { label: "Appearance", value: element.Appearance },
    { label: "Phase", value: element.Phase },
    { label: "Discovered By", value: element.Discover_By },
    { label: "Named By", value: element.Named_By },
    { label: "Atomic Weight (u)", value: element.Atomic_Weight },
    { label: "Density (kg/m³)", value: element.Density },
    { label: "Melting Point (K)", value: element.Melting_Point },
    { label: "Boiling Point (K)", value: element.Boiling_Point },
    { label: "Atomic Radius (pm)", value: element.Atomic_Radius },
    { label: "Covalent Radius (pm)", value: element.Covalent_Radius },
    { label: "Molar Heat (J/(mol·K))", value: element.Molar_Heat },
    { label: "Specific Volume (m³/kg)", value: element.Specific_Volume },
    { label: "Specific Heat (J/(kg·K))", value: element.Specific_Heat },
    { label: "Heat Fusion (kJ/mol)", value: element.Heat_Fusion },
    { label: "Heat Evaporation (kJ/mol)", value: element.Heat_Evaporation },
    { label: "Electron Affinity (kJ/mol)", value: element.Electron_Affinity },
    { label: "Thermal Conductivity (W/(m⋅K))", value: element.Thermal_Conductivity },
    { label: "Pauling Electronegativity", value: element.Pauling_Electronegativity },
    { label: "Ionisation Energy", value: element.Ionisation_Energy },
    { label: "Oxidation States", value: element.Oxidation_States },
    { label: "Electronic Configuration", value: element.Electronic_Configuration },
    { label: "Electron Configuration Semantic", value: element.Electron_Configuration_Semantic },
    { label: "Lattice", value: element.Lattice },
    { label: "Lattice Constant", value: element.Lattice_Constant },
    { label: "Block", value: element.Block },
    { label: "Shells", value: element.Shells },
    { label: "Summary", value: element.Summary },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] bg-card border-2 border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-4">
            <div
              className="w-20 h-20 rounded-xl flex items-center justify-center text-3xl font-bold shadow-lg border-2 border-white/20 text-white"
              style={{
                backgroundColor: `hsl(var(--${categoryClass.replace('element-', '')}))`,
              }}
            >
              {element.Symbol}
            </div>
            <div className="text-left">
              <div className="text-3xl font-bold text-foreground">{element.Name}</div>
              <div className="text-sm text-muted-foreground mt-1 font-medium">{element.Element_Category}</div>
            </div>
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-3">
            {properties.map((prop, index) => (
              prop.value && (
                <div key={index}>
                  <div className="flex justify-between items-start py-3 bg-secondary/30 px-4 rounded-lg">
                    <span className="font-semibold text-primary">{prop.label}:</span>
                    <span className="text-foreground text-right ml-4 font-medium">{prop.value}</span>
                  </div>
                </div>
              )
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
