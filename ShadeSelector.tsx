import { Shade } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface ShadeSelectorProps {
  shades: Shade[];
  selectedShade: Shade | null;
  onSelect: (shade: Shade) => void;
}

export function ShadeSelector({ shades, selectedShade, onSelect }: ShadeSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-foreground">Select Shade</h3>
        {selectedShade && (
          <div className="flex items-center gap-2">
            <div
              className="h-5 w-5 rounded-full border border-white shadow-sm"
              style={{ backgroundColor: selectedShade.hex_color }}
            />
            <span className="text-sm">
              {selectedShade.name} ({selectedShade.shade_code})
            </span>
          </div>
        )}
      </div>
      
      <div className="flex flex-wrap gap-3">
        {shades.map((shade) => (
          <button
            key={shade.id}
            onClick={() => onSelect(shade)}
            className={cn(
              "group relative flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-200",
              selectedShade?.id === shade.id
                ? "bg-primary/10 ring-2 ring-primary"
                : "hover:bg-muted"
            )}
          >
            <div
              className={cn(
                "h-10 w-10 rounded-full border-2 border-white shadow-md transition-transform duration-200",
                "group-hover:scale-110",
                selectedShade?.id === shade.id && "ring-2 ring-primary ring-offset-2"
              )}
              style={{ backgroundColor: shade.hex_color }}
            >
              {selectedShade?.id === shade.id && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Check className="h-4 w-4 text-white drop-shadow-md" />
                </div>
              )}
            </div>
            <span className="text-xs font-medium text-center max-w-[60px] truncate">
              {shade.name}
            </span>
            {shade.undertone && (
              <span className="text-[10px] text-muted-foreground capitalize">
                {shade.undertone}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
