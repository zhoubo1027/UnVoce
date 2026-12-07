import type { ReactNode } from "react";
import { fontStack, panel } from "@/components/figures/theme";

export function Frame({
  w,
  h,
  label,
  children,
}: {
  w: number;
  h: number;
  label: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="h-auto w-full"
      style={{ fontFamily: fontStack, background: panel }}
    >
      {children}
    </svg>
  );
}
