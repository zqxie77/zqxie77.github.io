"use client";

import type { BenchmarkImage } from "@/data/profile";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useId, useRef, useState } from "react";

type BenchmarkPreviewProps = BenchmarkImage & {
  title: string;
  badge: string;
  className?: string;
};

export function BenchmarkPreview({ title, src, alt, previewAspectRatio, badge, className }: BenchmarkPreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [zoomed, setZoomed] = useState(false);
  const hasPreviewAspectRatio = previewAspectRatio !== undefined;

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        aria-label={`Enlarge ${title} benchmark image`}
        aria-haspopup="dialog"
        className="relative block w-full cursor-zoom-in overflow-hidden rounded-md border border-rule bg-white pt-5 focus-visible:ring-2 focus-visible:ring-link focus-visible:ring-offset-2"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          dialog.current?.showModal();
        }}
      >
        <span className="relative block" style={{ aspectRatio: previewAspectRatio ?? 3 / 2 }}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1280px) 25rem, (min-width: 640px) 40vw, calc(100vw - 2rem)"
            className={hasPreviewAspectRatio ? "object-cover object-top" : "object-contain p-1.5"}
          />
        </span>
      </button>
      <span className="venue-badge pointer-events-none absolute top-1 left-1 z-10">{badge}</span>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="benchmark-dialog fixed inset-0 m-auto max-h-[calc(100dvh_-_1rem)] w-[calc(100%_-_1rem)] max-w-7xl overflow-auto rounded-lg border border-rule bg-white p-2 text-text shadow-xl backdrop:bg-black/65 sm:p-3"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setZoomed(false)}
      >
        <div className="flex items-center justify-between gap-2 px-1 pb-2">
          <h2 id={titleId} className="text-sm font-semibold">{title}</h2>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              className="order-last rounded-md px-2 py-1 text-sm font-semibold text-link hover:bg-rule"
              onClick={() => dialog.current?.close()}
            >
              Close
            </button>
            <button
              type="button"
              className="rounded-md px-2 py-1 text-sm font-semibold text-link hover:bg-rule"
              onClick={() => setZoomed((value) => !value)}
            >
              {zoomed ? "Fit to window" : "Zoom in"}
            </button>
          </div>
        </div>
        <div
          role="region"
          aria-label="Benchmark image"
          tabIndex={zoomed ? 0 : undefined}
          className="h-[min(76dvh,54rem)] overflow-auto overscroll-contain rounded-md border border-rule bg-white"
        >
          <div className={zoomed ? "relative h-[200%] w-[200%]" : "relative h-full w-full"}>
            <Image
              src={src}
              alt={alt}
              fill
              sizes="100vw"
              className={zoomed ? "object-contain object-left-top" : "object-contain p-1.5"}
            />
          </div>
        </div>
      </dialog>
    </div>
  );
}
