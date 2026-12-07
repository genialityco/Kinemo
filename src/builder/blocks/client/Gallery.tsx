"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/** Distancia mínima (px) de un deslizamiento horizontal para cambiar de imagen. */
const SWIPE_PX = 50;

export type GalleryImage = { url: string; thumbUrl?: string; alt: string; caption?: string };

export function GalleryClient({ images, aspect, lightbox, editing }: { images: GalleryImage[]; aspect: string; lightbox: boolean; editing?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const isOpen = open !== null;

  // Bloquea el scroll de la página y lleva el foco al botón de cerrar; al cerrar lo devuelve.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      html.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      // Trampa de foco: Tab no sale del diálogo.
      if (e.key === "Tab") {
        const items = [...document.querySelectorAll<HTMLElement>(".lp-lightbox button")];
        if (!items.length) return;
        const idx = items.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        items[(idx + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus();
      }
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return (
    <>
      {images.map((img, i) => (
        <figure key={i} style={{ margin: 0 }}>
          <button
            type="button"
            className="lp-gallery-item"
            style={{ aspectRatio: aspect, width: "100%", display: "block" }}
            onClick={() => lightbox && !editing && setOpen(i)}
            aria-label={img.alt ? `Ampliar: ${img.alt}` : `Ampliar imagen ${i + 1}`}
          >
            {/* Miniatura: el original solo se descarga al abrir el lightbox */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.thumbUrl || img.url} alt={img.alt} loading="lazy" decoding="async" />
            {img.caption ? <figcaption>{img.caption}</figcaption> : null}
          </button>
        </figure>
      ))}
      {open !== null && images[open] && typeof document !== "undefined" ? createPortal(
        // Portal a <body>: dentro de la sección quedaría atrapado en su contexto de apilamiento
        // y las secciones siguientes se pintarían encima al desplazarse.
        <div
          className="lp-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Imagen ampliada"
          onClick={() => {
            if (swipe.current?.moved) return;
            setOpen(null);
          }}
          onPointerDown={(e) => {
            swipe.current = { x: e.clientX, y: e.clientY, moved: false };
          }}
          onPointerUp={(e) => {
            const s = swipe.current;
            if (!s) return;
            const dx = e.clientX - s.x;
            if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(e.clientY - s.y) && images.length > 1) {
              s.moved = true;
              setOpen((i) => (i === null ? i : (i + (dx < 0 ? 1 : -1) + images.length) % images.length));
            }
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[open].url} alt={images[open].alt} draggable={false} onClick={(e) => e.stopPropagation()} />
          {images[open].caption ? <p className="lp-lightbox-caption">{images[open].caption}</p> : null}
          <button ref={closeRef} type="button" style={{ top: 20, right: 20 }} onClick={() => setOpen(null)} aria-label="Cerrar">
            <X />
          </button>
          {images.length > 1 ? (
            <>
              <button
                type="button"
                style={{ left: 20, top: "50%" }}
                aria-label="Anterior"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open - 1 + images.length) % images.length);
                }}
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                style={{ right: 20, top: "50%" }}
                aria-label="Siguiente"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open + 1) % images.length);
                }}
              >
                <ChevronRight />
              </button>
            </>
          ) : null}
        </div>,
        document.body,
      ) : null}
    </>
  );
}
