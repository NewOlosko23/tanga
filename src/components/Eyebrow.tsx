import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Section eyebrow label with the trail waypoint: an ember dot
 * and a short moss dash leading into the uppercase label.
 */
export default function Eyebrow({
  children,
  tone = "light",
  className = "",
}: EyebrowProps) {
  const textColor = tone === "dark" ? "text-parchment/85" : "text-moss";
  const dashColor = tone === "dark" ? "bg-parchment/40" : "bg-moss/50";

  return (
    <p className={`eyebrow flex items-center gap-3 ${textColor} ${className}`}>
      <span className="inline-block size-[7px] shrink-0 rounded-full bg-ember" aria-hidden="true" />
      <span className={`inline-block h-px w-7 shrink-0 ${dashColor}`} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
