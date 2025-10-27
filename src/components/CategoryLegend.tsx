import { ELEMENT_COLOR_MAP } from "@/types/element";

export const CategoryLegend = () => {
  const categories = Object.keys(ELEMENT_COLOR_MAP);

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-2 text-[10px]">
      {categories.map((category) => {
        const colorClass = ELEMENT_COLOR_MAP[category].replace('element-', '');
        return (
          <div key={category} className="flex items-center gap-1.5 bg-card/80 px-2 py-0.5 rounded-full border border-border/50 backdrop-blur-sm shadow-sm">
            <div
              className="w-3 h-3 rounded-full border border-white/30 shadow-sm"
              style={{
                backgroundColor: `hsl(var(--${colorClass}))`,
              }}
            />
            <span className="text-foreground font-medium">{category}</span>
          </div>
        );
      })}
    </div>
  );
};
