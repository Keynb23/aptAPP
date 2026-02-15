import { forwardRef, type ReactNode } from "react";
import {
  Input as AriaInput,
  type InputProps as AriaInputProps,
  Label,
  TextField,
  FieldError,
  Text,
} from "react-aria-components";
import { twMerge } from "tailwind-merge";

export interface InputProps extends AriaInputProps {
  label?: string;
  className?: string;
  errorMessage?: string;
  description?: string;
  startContent?: ReactNode;
  endContent?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      errorMessage,
      description,
      startContent,
      endContent,
      ...props
    },
    ref,
  ) => {
    return (
      <TextField
        className="flex flex-col gap-1 w-full"
        isInvalid={!!errorMessage}
      >
        {label && (
          <Label className="text-sm font-medium text-gray-700">{label}</Label>
        )}
        <div className="relative">
          {startContent && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10 pointer-events-none flex items-center justify-center">
              {startContent}
            </div>
          )}
          <AriaInput
            ref={ref}
            className={({ isFocused }) =>
              twMerge(
                "flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-falcon-brown focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                isFocused && "ring-2 ring-falcon-brown",
                startContent && "pl-8",
                endContent && "pr-8",
                className,
              )
            }
            {...props}
          />
          {endContent && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 z-10 pointer-events-none flex items-center justify-center">
              {endContent}
            </div>
          )}
        </div>
        {description && (
          <Text slot="description" className="text-xs text-gray-500">
            {description}
          </Text>
        )}
        {errorMessage && (
          <FieldError className="text-xs text-red-600">
            {errorMessage}
          </FieldError>
        )}
      </TextField>
    );
  },
);
Input.displayName = "Input";
