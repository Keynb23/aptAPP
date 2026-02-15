import { cva, type VariantProps } from "class-variance-authority";
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
} from "react-aria-components";
import { twMerge } from "tailwind-merge";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-falcon-brown focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white",
  {
    variants: {
      variant: {
        default: "bg-falcon-brown text-white hover:bg-opacity-90",
        outline:
          "border border-falcon-brown text-falcon-brown hover:bg-falcon-brown hover:text-white",
        ghost: "hover:bg-falcon-brown/10 text-falcon-brown",
        link: "text-falcon-brown underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 py-2 px-4",
        sm: "h-9 px-3 rounded-md",
        lg: "h-11 px-8 rounded-md text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends AriaButtonProps, VariantProps<typeof buttonVariants> {
  className?: string;
}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <AriaButton
      className={({ isPressed, isHovered, isFocused }) =>
        twMerge(
          buttonVariants({ variant, size, className }),
          isPressed && "scale-95",
        )
      }
      {...props}
    />
  );
}
