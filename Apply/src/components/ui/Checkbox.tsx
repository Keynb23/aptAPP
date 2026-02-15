import {
  Checkbox as AriaCheckbox,
  type CheckboxProps as AriaCheckboxProps,
} from "react-aria-components";
import { twMerge } from "tailwind-merge";

export interface CheckboxProps extends AriaCheckboxProps {
  label?: string;
  className?: string;
}

export function Checkbox({ className, label, ...props }: CheckboxProps) {
  return (
    <div className="flex items-center">
      <AriaCheckbox
        {...props}
        className={({ isSelected, isFocused }) =>
          twMerge(
            "group flex items-center gap-2 text-sm font-medium text-gray-700 transition-colors",
            className,
          )
        }
      >
        {({ isSelected, isFocused }) => (
          <>
            <div
              className={twMerge(
                "flex h-4 w-4 shrink-0 items-center justify-center rounded border border-gray-300 bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-falcon-brown focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                isSelected && "bg-falcon-brown text-white border-falcon-brown",
                isFocused && "ring-2 ring-falcon-brown",
              )}
            >
              <svg
                viewBox="0 0 14 14"
                className={twMerge(
                  "h-3 w-3 fill-current",
                  isSelected ? "block" : "hidden",
                )}
              >
                <path
                  fillRule="evenodd"
                  d="M12.8 2.3a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L1.7 7.82a.75.75 0 0 1 1.06-1.06L5.02 9.01L11.74 2.3a.75.75 0 0 1 1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            {label}
          </>
        )}
      </AriaCheckbox>
    </div>
  );
}
