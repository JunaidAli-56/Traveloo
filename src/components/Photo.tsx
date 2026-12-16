"use client";

import clsx from "clsx";
import Image, { type ImageLoaderProps } from "next/image";
import { useState } from "react";
import blur from "@/lib/blur.json";

const previews: Record<string, string> = blur;
const isUnsplash = (src: string) => src.startsWith("https://images.unsplash.com/");

/** Unsplash resizes on its own CDN, so each screen downloads only the size it needs. */
const unsplashLoader = ({ src, width, quality }: ImageLoaderProps) => {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 55));
  return url.toString();
};

export const previewFor = (src: string) =>
  previews[isUnsplash(src) ? new URL(src).pathname.replace("/photo-", "") : src];

/**
 * A photo that fills its box. A blurred preview with a shimmer shows at once,
 * then the sharp photo fades in over it.
 * `className` sizes and positions the box (include `relative` or `absolute`).
 */
export default function Photo({
  src,
  alt,
  sizes,
  className,
  imgClassName,
  priority,
  quality,
  critical,
}: {
  src: string;
  alt: string;
  sizes: string;
  className: string;
  imgClassName?: string;
  priority?: boolean;
  quality?: number;
  /** The intro loader waits for this photo. */
  critical?: boolean;
}) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  const preview = previewFor(src);

  return (
    <span className={clsx("block overflow-hidden bg-brand-100", className)}>
      {preview && (
        <span
          aria-hidden
          className="absolute inset-0 scale-110 bg-cover bg-center blur-lg"
          style={{ backgroundImage: `url(${preview})` }}
        />
      )}
      {state === "loading" && <span aria-hidden className="shimmer absolute inset-0" />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        loader={isUnsplash(src) ? unsplashLoader : undefined}
        data-critical={critical || undefined}
        onLoad={() => setState("loaded")}
        onError={() => setState("failed")}
        className={clsx("object-cover", imgClassName)}
        // Inline so it never competes with the hover transitions in imgClassName.
        style={{ opacity: state === "loaded" ? 1 : 0, transitionProperty: "opacity, transform, scale", transitionDuration: "0.7s" }}
      />
    </span>
  );
}
