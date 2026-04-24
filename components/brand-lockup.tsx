"use client";

import Image from "next/image";
import clsx from "clsx";

interface BrandLockupProps {
  compact?: boolean;
  className?: string;
}

export default function BrandLockup({
  compact = false,
  className,
}: BrandLockupProps) {
  return (
    <div className={clsx("flex items-center gap-3", className)}>
      <div
        className={clsx(
          "relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-md",
          compact ? "h-12 w-12" : "h-16 w-16",
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,254,21,0.18),transparent_70%)]" />
        <Image
          src="/brand/logo-symbol.svg"
          alt="Símbolo BlackElephant"
          fill
          className="relative object-contain p-2"
          priority
        />
      </div>

      <div className="leading-none">
        <span
          className={clsx(
            "block font-medium tracking-[-0.08em] text-white",
            compact ? "text-xl" : "text-[1.75rem] sm:text-[2.2rem]",
          )}
        >
          Black
          <span className="text-brand">Elephant</span>
        </span>
        {!compact ? (
          <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.32em] text-white/55 sm:text-xs">
            Sites • Landing Pages • Apps
          </span>
        ) : null}
      </div>
    </div>
  );
}
