import { Check, Palette } from "lucide-react";
import React from "react";

const ColorPicker = ({ selectedColor, onChange }) => {
  const colors = [
    // Classic bright colors
    { name: "Blue", value: "#3B82F6" },
    { name: "Green", value: "#10B981" },
    { name: "Yellow", value: "#FACC15" },
    { name: "Red", value: "#EF4444" },
    { name: "Purple", value: "#8B5CF6" },
    { name: "Orange", value: "#F59E0B" },

    // Pastel shades
    { name: "Sky Blue", value: "#38BDF8" },
    { name: "Mint", value: "#34D399" },
    { name: "Coral", value: "#FB7185" },
    { name: "Lavender", value: "#A78BFA" },
    { name: "Peach", value: "#FDBA74" },
    { name: "Aqua", value: "#22D3EE" },

    // Deep / Muted tones
    { name: "Teal", value: "#0D9488" },
    { name: "Indigo", value: "#6366F1" },
    { name: "Rose", value: "#F43F5E" },
    { name: "Amber", value: "#F59E0B" },
    { name: "Cyan", value: "#06B6D4" },
    { name: "Slate", value: "#64748B" },

    // Earthy / Neutral
    { name: "Olive", value: "#84CC16" },
    { name: "Brown", value: "#92400E" },
    { name: "Sand", value: "#FCD34D" },
    { name: "Charcoal", value: "#374151" },
    { name: "Cream", value: "#F5F5DC" },
    { name: "Mocha", value: "#B45309" },

    // Vibrant modern tones
    { name: "Magenta", value: "#DB2777" },
    { name: "Lime", value: "#84CC16" },
    { name: "Turquoise", value: "#14B8A6" },
    { name: "Cobalt", value: "#2563EB" },
    { name: "Crimson", value: "#DC2626" },
    { name: "Plum", value: "#7E22CE" },
  ];

  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-sm text-purple-600 bg-gradient-to-br from-purple-50 to-purple-100 ring-purple-300 hover:ring transition-all px-3 py-2 rounded-lg"
      >
        <Palette size={16} />
        <span className="max-sm:hidden">Accent</span>
      </button>

      {isOpen && (
        <div className="grid grid-cols-4 w-60 gap-3 absolute top-full left-0 p-3 mt-2 z-10 bg-white rounded-md border border-gray-200 shadow-sm">
          {colors.map((color) => (
            <div
              key={color.value}
              className="relative cursor-pointer group flex flex-col items-center"
              onClick={() => {
                onChange(color.value);
                setIsOpen(false);
              }}
            >
              <div
                className="w-12 h-12 rounded-full border-2 border-transparent group-hover:border-black/25 transition-colors"
                style={{ backgroundColor: color.value }}
              >
                {selectedColor === color.value && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Check className="size-5 text-white" />
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-600 mt-1">{color.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ColorPicker;
