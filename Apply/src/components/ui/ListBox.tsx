import { type ReactNode } from "react";
import {
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  type ListBoxProps as AriaListBoxProps,
  type ListBoxItemProps as AriaListBoxItemProps,
} from "react-aria-components";
import { twMerge } from "tailwind-merge";

export interface ListBoxProps<T extends object> extends AriaListBoxProps<T> {
  className?: string;
  children: ReactNode | ((item: T) => ReactNode);
}

export function ListBox<T extends object>({
  className,
  children,
  ...props
}: ListBoxProps<T>) {
  return (
    <AriaListBox
      {...props}
      className={twMerge(
        "w-full rounded-md border border-gray-300 bg-white p-1 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-falcon-brown",
        className,
      )}
    >
      {children}
    </AriaListBox>
  );
}

export function ListBoxItem(props: AriaListBoxItemProps) {
  return (
    <AriaListBoxItem
      {...props}
      className={({ isFocused, isSelected, isHovered }) =>
        twMerge(
          "group flex w-full cursor-default select-none items-center rounded-sm px-2 py-2 text-sm outline-none transition-colors",
          (isFocused || isHovered) && "bg-falcon-brown/10 text-falcon-brown",
          isSelected &&
            "bg-falcon-brown text-white hover:bg-falcon-brown hover:text-white",
        )
      }
    />
  );
}
