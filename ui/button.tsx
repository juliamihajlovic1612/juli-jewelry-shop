import * as React from "react";
import clsx from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "outline";
};

export function Button({ className, variant = "solid", ...props }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm transition focus:outline-none focus:ring-2 focus:ring-offset-2";
  const solid =
    "bg-black text-white hover:bg-gray-800 focus:ring-black";
  const outline =
    "border border-gray-300 text-gray-900 hover:bg-gray-100 focus:ring-gray-300";
  return (
    <button
      className={clsx(base, variant === "solid" ? solid : outline, className)}
      {...props}
    />
  );
}
