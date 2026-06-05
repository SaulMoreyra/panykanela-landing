"use client";

import Image from "next/image";
import { useCallback, useId, useRef, useState } from "react";

import {
  galleryCatalog,
  galleryFilters,
  type GalleryFilter,
  type GalleryItem,
} from "@/lib/images";
import { cn, focusRing, pagePad } from "@/lib/ui";

const chipBase = cn(
  "inline-flex min-h-11 cursor-pointer items-center gap-2 border border-rule-2",
  "bg-transparent px-4 py-3 text-sm font-medium text-foreground",
  "transition-[background,border-color,color] duration-150 ease-out",
  "hover:border-rule hover:text-cta active:translate-y-px",
  focusRing
);

export function PhotoGallery() {
  const listId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState<GalleryFilter>("todos");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const visible =
    filter === "todos"
      ? galleryCatalog
      : galleryCatalog.filter((item) => item.category === filter);

  const openItem = useCallback((item: GalleryItem) => {
    setActive(item);
    dialogRef.current?.showModal();
  }, []);

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
    setActive(null);
  }, []);

  return (
    <div className={cn(pagePad, "pb-16")}>
      <div
        className="mb-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filtrar fotos del catálogo"
      >
        {galleryFilters.map((chip) => {
          const selected = filter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              role="tab"
              id={`${listId}-${chip.id}`}
              aria-selected={selected}
              aria-controls={`${listId}-panel`}
              className={cn(
                chipBase,
                selected && "border-foreground bg-paper-2 text-foreground"
              )}
              onClick={() => setFilter(chip.id)}
            >
              {chip.label}
              <span
                className="text-xs text-muted tabular-nums"
                aria-hidden="true"
              >
                {chip.id === "todos"
                  ? galleryCatalog.length
                  : galleryCatalog.filter((i) => i.category === chip.id).length}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mb-8 text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "foto" : "fotos"}
        {filter !== "todos"
          ? ` · ${galleryFilters.find((f) => f.id === filter)?.label}`
          : ""}
      </p>

      <ul
        id={`${listId}-panel`}
        role="tabpanel"
        aria-labelledby={`${listId}-${filter}`}
        className={cn(
          "m-0 grid list-none grid-cols-1 gap-6 p-0 min-[36rem]:grid-cols-2 min-[48rem]:grid-cols-3 min-[48rem]:gap-8",
          "min-w-0"
        )}
      >
        {visible.map((item) => (
          <li key={item.id} className="flex min-w-0">
            <button
              type="button"
              className={cn(
                "group flex w-full min-w-0 cursor-pointer flex-col overflow-hidden",
                "border border-rule-2 bg-paper-2 p-0 text-left text-inherit",
                "transition-[border-color] duration-150 hover:border-rule",
                focusRing
              )}
              aria-label={`Ampliar foto: ${item.title}`}
              onClick={() => openItem(item)}
            >
              <span className="relative block aspect-[3/4] w-full shrink-0 overflow-hidden">
                <Image
                  src={item.src}
                  alt=""
                  aria-hidden
                  fill
                  sizes="(max-width: 30rem) 100vw, (max-width: 48rem) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  loading="lazy"
                />
              </span>
              <span className="flex min-h-[3.25rem] shrink-0 items-center justify-between gap-4 border-t border-rule-2 px-4 py-2">
                <span className="line-clamp-2 min-w-0 flex-1 font-serif text-sm leading-snug font-semibold">
                  {item.title}
                </span>
                <span className="shrink-0 text-xs whitespace-nowrap text-muted">
                  Ver más
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={cn(
          "dialog-scrim m-auto w-[calc(100%-1.5rem)] max-w-[min(44rem,calc(100vw-3rem))]",
          "max-h-dvh border-0 bg-transparent p-0"
        )}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog();
        }}
      >
        {active ? (
          <div
            className={cn(
              "relative max-h-[calc(100dvh-4rem)] overflow-auto border border-rule",
              "bg-background px-4 pt-14 pb-4"
            )}
          >
            <button
              type="button"
              className={cn(
                "absolute top-4 right-4 z-2 flex h-11 w-11 cursor-pointer items-center justify-center",
                "border border-rule bg-background text-xl leading-none text-foreground",
                "hover:border-cta hover:text-cta",
                focusRing
              )}
              onClick={closeDialog}
              aria-label="Cerrar vista ampliada"
            >
              ×
            </button>
            <figure className="m-0 w-full">
              <div
                className={cn(
                  "relative flex min-h-56 w-full items-center justify-center",
                  "max-h-[min(78dvh,40rem)] overflow-hidden border border-rule-2",
                  "bg-paper-2 p-4"
                )}
              >
                <Image
                  src={active.src}
                  alt={active.alt}
                  width={1200}
                  height={1600}
                  sizes="(max-width: 48rem) 90vw, 40rem"
                  className="mx-auto block h-auto max-h-[min(74dvh,38rem)] w-auto max-w-full object-contain"
                  priority
                />
              </div>
              <figcaption className="mt-6 grid gap-1 text-center">
                <span className="font-serif text-xl font-semibold">
                  {active.title}
                </span>
                <span className="text-muted">{active.alt}</span>
              </figcaption>
            </figure>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
