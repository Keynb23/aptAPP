import { type ReactNode } from "react";
import {
  Select as AriaSelect,
  Label,
  Button,
  Popup,
  ListBox,
  ListBoxItem,
  Popover,
  type SelectProps as AriaSelectProps,
  type ValidationResult,
  FieldError,
  Text,
} from "react-aria-components";
import { twMerge } from "tailwind-merge";

export interface SelectProps<T extends object> extends AriaSelectProps<T> {
  label?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
  children: ReactNode | ((item: T) => ReactNode);
  description?: string;
}

export function Select<T extends object>({
  label,
  errorMessage,
  children,
  placeholder = "Select an option",
  description,
  ...props
}: SelectProps<T>) {
  return (
    <AriaSelect {...props} className="flex flex-col gap-1 w-full">
      {label && (
        <Label className="text-sm font-medium text-gray-700">{label}</Label>
      )}
      <Button
        className={({ isPressed, isFocused }) =>
          twMerge(
            "flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-falcon-brown focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
            isFocused && "ring-2 ring-falcon-brown",
            isPressed && "bg-gray-50",
          )
        }
      >
        {({ selectedItem }) =>
          selectedItem ? (
            <span className="truncate">{selectedItem.textValue}</span>
          ) : (
            <span className="text-gray-500">{placeholder}</span>
          )
        }
        <span aria-hidden="true" className="ml-2 text-gray-400">
          ▼
        </span>
      </Button>
      {description && (
        <Text slot="description" className="text-xs text-gray-500">
          {description}
        </Text>
      )}
      <FieldError className="text-xs text-red-600">{errorMessage}</FieldError>
      <Popover className="min-w-[var(--trigger-width)] overflow-auto rounded-md border border-gray-200 bg-white p-1 shadow-md ring-1 ring-black ring-opacity-5 focus:outline-none">
        <ListBox className="outline-none p-1">{children}</ListBox>
      </Popover>
    </AriaSelect>
  );
}

export function SelectItem(props: any) {
  return (
    <ListBoxItem
      {...props}
      className={({ isFocused, isSelected }) =>
        twMerge(
          "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
          isFocused && "bg-falcon-brown/10 text-falcon-brown",
          isSelected && "bg-falcon-brown text-white",
        )
      }
    />
  );
}
