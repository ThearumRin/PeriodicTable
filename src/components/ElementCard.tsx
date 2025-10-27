import { ElementData, ELEMENT_COLOR_MAP } from "@/types/element";

interface ElementCardProps {
  element: ElementData;
  onClick: () => void;
}

export const ElementCard = ({ element, onClick }: ElementCardProps) => {
  const categoryClass = ELEMENT_COLOR_MAP[element.Element_Category] || "bg-secondary";
  const colorVar = categoryClass.replace('element-', '');

  return (
    <button
      onClick={onClick}
      className="group relative h-full w-full min-h-[60px] rounded border-2 border-white/10 transition-all duration-300 hover:scale-110 hover:border-white/30 hover:shadow-2xl hover:shadow-primary/20 hover:z-10 flex flex-col items-center justify-center p-0.5 overflow-hidden"
      style={{
        backgroundColor: `hsl(var(--${colorVar}))`,
      }}
    >
      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10 flex flex-col items-center justify-center w-full">
        <div className="text-[9px] leading-none mb-0.5 font-medium text-white/90">{element.Atomic_Number}</div>
        <div className="text-lg font-bold leading-none mb-0.5 text-white drop-shadow-sm">{element.Symbol}</div>
        <div className="text-[9px] leading-tight text-center text-white/95 max-w-full overflow-hidden text-ellipsis whitespace-nowrap px-0.5">{element.Name}</div>
        <div className="text-[8px] leading-none mt-0.5 text-white/85">{element.Atomic_Weight}</div>
      </div>
    </button>
  );
};
