import { useState } from "react";
import { Property } from "../../types/property";

interface PropertySelectProps {
  label: string;
  items: Property[];
  selectedId?: string;
  onSelectionChange: (id: string) => void;
  errorMessage?: string;
  placeholder?: string;
}

export function PropertySelect({ 
  label, 
  items, 
  selectedId, 
  onSelectionChange, 
  errorMessage, 
  placeholder = "Choose a floor plan..." 
}: PropertySelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Find the currently selected property to display its name
  const selectedProperty = items.find((p) => p.id === selectedId);

  return (
    <div className="relative w-full space-y-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      
      <div 
        className="group relative"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {/* Trigger Button */}
        <div className={`flex items-center justify-between bg-white px-4 py-2 border rounded-md transition-all ${errorMessage ? 'border-red-500' : 'border-gray-300'} hover:border-[#8B5E3C]`}>
          <span className={`text-base ${!selectedProperty ? 'text-gray-400' : 'text-black'}`}>
            {selectedProperty ? selectedProperty.name : placeholder}
          </span>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth="1.5" 
            stroke="currentColor" 
            className={`h-5 w-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>

        {/* Dropdown Menu */}
        <div className={`absolute z-50 flex w-full flex-col bg-white border border-gray-200 rounded-b-md shadow-xl transition-all duration-200 ${isOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
          <div className="max-h-60 overflow-y-auto">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectionChange(item.id);
                  setIsOpen(false);
                }}
                className="w-full text-left px-4 py-3 hover:bg-[#F5F1EE] border-b border-gray-50 last:border-none group/item"
              >
                <div className="flex justify-between items-center">
                  <span className={`font-medium ${selectedId === item.id ? 'text-[#8B5E3C]' : 'text-gray-700'}`}>
                    {item.name}
                  </span>
                  <div className="text-right text-xs text-gray-400 group-hover/item:text-gray-600">
                    <div>{item.beds} Bed / {item.baths} Bath</div>
                    <div>{item.sqFt} sqft</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      {errorMessage && <p className="text-xs text-red-500">{errorMessage}</p>}
    </div>
  );
}