import type { ReactNode } from "react";

// The fixed 1280px content column from the design, centered, with the
// page's horizontal padding (56px desktop, ~20px mobile).
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-5 md:px-14 ${className}`}>
      {children}
    </div>
  );
}
