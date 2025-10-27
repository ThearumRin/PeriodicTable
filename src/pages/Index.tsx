import { useState, useEffect } from "react";
import { ElementData } from "@/types/element";
import { loadElementData } from "@/utils/csvParser";
import { ElementCard } from "@/components/ElementCard";
import { ElementDetail } from "@/components/ElementDetail";
import { CategoryLegend } from "@/components/CategoryLegend";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Loader2 } from "lucide-react";

const TABLE_COLUMNS = 18;
const TABLE_ROWS = 10;

const Index = () => {
  const [elements, setElements] = useState<ElementData[]>([]);
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadElementData().then((data) => {
      setElements(data);
      setIsLoading(false);
    });
  }, []);

  const getElementAt = (row: number, col: number): ElementData | null => {
    return elements.find(
      (elem) => parseInt(elem.Table_Row) === row && parseInt(elem.Table_Column) === col
    ) || null;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="h-screen relative flex flex-col overflow-hidden">
      <AnimatedBackground />
      <div className="flex-none py-3 px-3">
        <div className="max-w-[1500px] mx-auto">
          <header className="text-center mb-2">
            <h1 className="text-2xl font-bold mb-1 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent drop-shadow-lg">
              Periodic Table of Elements
            </h1>
            <p className="text-xs text-foreground/80 font-medium">Click any element to view detailed properties</p>
          </header>

          <CategoryLegend />

          <div
            className="grid gap-1 mx-auto p-2 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-2xl"
            style={{
              gridTemplateColumns: `repeat(${TABLE_COLUMNS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${TABLE_ROWS}, minmax(0, 1fr))`,
              maxWidth: '100%',
              height: 'auto',
            }}
          >
            {Array.from({ length: TABLE_ROWS * TABLE_COLUMNS }).map((_, index) => {
              const row = Math.floor(index / TABLE_COLUMNS) + 1;
              const col = (index % TABLE_COLUMNS) + 1;
              const element = getElementAt(row, col);

              return element ? (
                <ElementCard
                  key={`${row}-${col}`}
                  element={element}
                  onClick={() => setSelectedElement(element)}
                />
              ) : (
                <div key={`${row}-${col}`} className="h-full min-h-[60px]" />
              );
            })}
          </div>
        </div>
      </div>

      <ElementDetail
        element={selectedElement}
        isOpen={!!selectedElement}
        onClose={() => setSelectedElement(null)}
      />
    </div>
  );
};

export default Index;
