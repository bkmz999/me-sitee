"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  zoom?: boolean;
  grayscale?: boolean;
  imageClassName?: string;
  children?: ReactNode;
};

/**
 * Фото с оптимизацией next/image. Если файл не загрузился,
 * показывается графитовая заглушка с тонкими линиями — вёрстка не ломается.
 */
export default function Photo({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
  zoom = false,
  grayscale = false,
  imageClassName = "",
  children,
}: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group overflow-hidden bg-graphite ${
        className.includes("absolute") ? "" : "relative"
      } ${className}`}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 bg-gradient-to-br from-slate via-graphite to-ink"
        >
          <div className="absolute inset-6 border border-gold/20" />
          <div className="absolute left-1/2 top-1/2 h-px w-1/3 -translate-x-1/2 bg-gold/30" />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={`object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
            zoom ? "group-hover:scale-[1.06]" : ""
          } ${grayscale ? "grayscale transition-[filter,transform] duration-[1400ms] group-hover:grayscale-0" : ""} ${imageClassName}`}
        />
      )}
      {children}
    </div>
  );
}
