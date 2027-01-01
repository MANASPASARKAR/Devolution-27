"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GALLERY_CONFIG, type GalleryPhotoItem } from "@/config/gallery";
import {
  ClipReveal,
  ensureGsapPlugins,
  prefersReducedMotion,
  Reveal,
  TextReveal,
} from "@/components/animations";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import GalleryLightbox from "./GalleryLightbox";

interface GalleryPlateProps {
  item: GalleryPhotoItem;
  aspectClass: string;
  sizes: string;
  onOpen: (index: number, el: HTMLButtonElement | null) => void;
  index: number;
  priority?: boolean;
}

function GalleryPlate({
  item,
  aspectClass,
  sizes,
  onOpen,
  index,
  priority = false,
}: GalleryPlateProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      data-gallery-plate={item.id}
      onClick={(event) => onOpen(index, event.currentTarget)}
      aria-label={`Open photograph ${item.indexLabel}: ${item.caption}`}
      className="gal-plate group relative block w-full overflow-hidden rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-2.5 text-left transition-colors duration-[220ms] hover:border-[rgba(243,242,238,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:p-3"
    >
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)] bg-[#181818] ${aspectClass}`}
      >
        {!failed ? (
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes={sizes}
            priority={priority}
            onError={() => setFailed(true)}
            className={`gal-plate-img object-cover brightness-[0.82] ${
              item.objectPosition ??
              (item.orientation === "portrait" ? "object-[50%_20%]" : "object-center")
            }`}
          />
        ) : (
          <div className="dg-cavity-dots flex h-full w-full items-center justify-center font-mono text-[12px] text-[rgba(243,242,238,0.48)]">
            PLATE {item.indexLabel} UNAVAILABLE
          </div>
        )}

        {/* Top-left index stamp */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-md border border-[rgba(243,242,238,0.16)] bg-[#090909]/90 px-2 py-1 font-mono text-[10px] tabular-nums tracking-[0.06em] text-[#F3F2EE]"
        >
          [{item.indexLabel}] · {item.category.toUpperCase()}
        </span>

        {/* Top-right expand cue */}
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[rgba(243,242,238,0.16)] bg-[#090909]/90 text-[#F3F2EE] transition-transform duration-[220ms] group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
        >
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Caption strip below frame (slides subtly crisp on hover/focus) */}
      <div className="gal-caption mt-3 flex items-baseline justify-between gap-4 px-1 pb-0.5">
        <p className="text-[14px] leading-5 font-medium tracking-[-0.01em] text-[#F3F2EE]">
          {item.caption}
        </p>
        <span className="shrink-0 font-mono text-[10px] tracking-[0.05em] text-[rgba(243,242,238,0.46)]">
          {item.isTemporaryAsset ? "TEMP" : item.year}
        </span>
      </div>
    </button>
  );
}

export default function InteractiveGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const { gallerySection, items } = GALLERY_CONFIG;
  const [plate1, plate2, plate3, plate4, plate5] = items;
  const extraPlates = items.slice(5);
  const [plate6, plate7, plate8, plate9] = extraPlates;
  const overflowPlates = extraPlates.slice(4);

  const handleOpen = (index: number, el: HTMLButtonElement | null) => {
    triggerRef.current = el;
    setActiveIndex(index);
  };

  // Subtle differential scroll parallax on desktop editorial plates
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const nodes = sectionEl.querySelectorAll<HTMLElement>(
          "[data-gallery-parallax]",
        );
        nodes.forEach((node) => {
          const travel = Number(node.dataset.galleryParallax ?? "0");
          if (!Number.isFinite(travel) || travel === 0) return;

          gsap.fromTo(
            node,
            { y: travel },
            {
              y: -travel * 0.65,
              ease: "none",
              scrollTrigger: {
                trigger: node,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            },
          );
        });
      });
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  if (items.length === 0) return null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="dg-section-anchor w-full border-t border-[rgba(243,242,238,0.08)] bg-[#090909] py-16 antialiased md:py-24 lg:py-24"
      style={{ fontFamily: '"Google Sans", system-ui, sans-serif' }}
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        {/* Chapter Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
            <div className="flex items-center gap-3">
              <span className="tabular-nums text-[#F3F2EE]">
                {gallerySection.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{gallerySection.chapterLabel}</span>
            </div>
            <span className="tabular-nums text-[12px] text-[rgba(243,242,238,0.52)]">
              {gallerySection.sideNote}
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <TextReveal
                as="h2"
                text={gallerySection.heading}
                className="text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#F3F2EE]"
                duration={0.8}
              />
              <span id="gallery-heading" className="sr-only">
                {gallerySection.heading}
              </span>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1">
              <p className="max-w-[46ch] text-[15px] leading-6 text-[rgba(243,242,238,0.66)] md:text-[16px]">
                {gallerySection.description}
              </p>
            </Reveal>
          </div>
        </header>

        {/* Asymmetric Editorial Photo Archive */}
        <div className="mt-8 space-y-8 md:mt-10 md:space-y-12">
          {/* Band A — Full-Width Feature Plate */}
          {plate1 && (
            <ClipReveal duration={0.95}>
              <GalleryPlate
                item={plate1}
                index={0}
                aspectClass="aspect-[16/10] md:aspect-[21/8]"
                sizes="(max-width: 1200px) 100vw, 1168px"
                onOpen={handleOpen}
              />
            </ClipReveal>
          )}

          {/* Band B — Tall Portrait + Offset Landscape + Editorial Contact-Sheet Note */}
          {(plate2 || plate3) && (
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {plate2 && (
                <div
                  data-gallery-parallax={plate2.parallaxOffset}
                  className="lg:col-span-5"
                >
                  <ClipReveal duration={0.9} delay={0.05}>
                    <GalleryPlate
                      item={plate2}
                      index={1}
                      aspectClass="aspect-[4/5]"
                      sizes="(max-width: 1024px) 100vw, 460px"
                      onOpen={handleOpen}
                    />
                  </ClipReveal>
                </div>
              )}

              <div className="flex flex-col gap-8 lg:col-span-7 lg:mt-14">
                {plate3 && (
                  <div data-gallery-parallax={plate3.parallaxOffset}>
                    <ClipReveal duration={0.9} delay={0.1}>
                      <GalleryPlate
                        item={plate3}
                        index={2}
                        aspectClass="aspect-[3/2]"
                        sizes="(max-width: 1024px) 100vw, 660px"
                        onOpen={handleOpen}
                      />
                    </ClipReveal>
                  </div>
                )}

                <Reveal delay={0.12}>
                  <div className="rounded-xl border border-[rgba(243,242,238,0.10)] bg-[#111111] p-5 sm:p-6">
                    <p className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.5)]">
                      {gallerySection.editorialNoteTitle.toUpperCase()}
                    </p>
                    <p className="mt-2.5 max-w-[58ch] text-[14px] leading-6 text-[rgba(243,242,238,0.68)]">
                      {gallerySection.editorialNoteBody}
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          )}

          {/* Band C — Contrasting Diptych with Subtle Counter-Stagger */}
          {(plate4 || plate5) && (
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {plate4 && (
                <div
                  data-gallery-parallax={plate4.parallaxOffset}
                  className="lg:col-span-7"
                >
                  <ClipReveal duration={0.9}>
                    <GalleryPlate
                      item={plate4}
                      index={3}
                      aspectClass="aspect-[4/3]"
                      sizes="(max-width: 1024px) 100vw, 660px"
                      onOpen={handleOpen}
                    />
                  </ClipReveal>
                </div>
              )}

              {plate5 && (
                <div
                  data-gallery-parallax={plate5.parallaxOffset}
                  className="lg:col-span-5 lg:mt-16"
                >
                  <ClipReveal duration={0.9} delay={0.08}>
                    <GalleryPlate
                      item={plate5}
                      index={4}
                      aspectClass="aspect-[3/2]"
                      sizes="(max-width: 1024px) 100vw, 460px"
                      onOpen={handleOpen}
                    />
                  </ClipReveal>
                </div>
              )}
            </div>
          )}

          {/* Band D — Extended Archive Grid (plates 06–09) */}
          {(plate6 || plate7) && (
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {plate6 && (
                <div
                  data-gallery-parallax={plate6.parallaxOffset}
                  className="lg:col-span-7"
                >
                  <ClipReveal duration={0.9}>
                    <GalleryPlate
                      item={plate6}
                      index={5}
                      aspectClass="aspect-[3/2]"
                      sizes="(max-width: 1024px) 100vw, 660px"
                      onOpen={handleOpen}
                    />
                  </ClipReveal>
                </div>
              )}
              {plate7 && (
                <div
                  data-gallery-parallax={plate7.parallaxOffset}
                  className="lg:col-span-5 lg:mt-10"
                >
                  <ClipReveal duration={0.9} delay={0.08}>
                    <GalleryPlate
                      item={plate7}
                      index={6}
                      aspectClass="aspect-[4/3]"
                      sizes="(max-width: 1024px) 100vw, 460px"
                      onOpen={handleOpen}
                    />
                  </ClipReveal>
                </div>
              )}
            </div>
          )}

          {(plate8 || plate9) && (
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {plate8 && (
                <div
                  data-gallery-parallax={plate8.parallaxOffset}
                  className="lg:col-span-7 lg:mt-12"
                >
                  <ClipReveal duration={0.9}>
                    <GalleryPlate
                      item={plate8}
                      index={7}
                      aspectClass="aspect-[3/2]"
                      sizes="(max-width: 1024px) 100vw, 660px"
                      onOpen={handleOpen}
                    />
                  </ClipReveal>
                </div>
              )}
              {plate9 && (
                <div
                  data-gallery-parallax={plate9.parallaxOffset}
                  className="lg:col-span-5"
                >
                  <ClipReveal duration={0.9} delay={0.08}>
                    <GalleryPlate
                      item={plate9}
                      index={8}
                      aspectClass={
                        plate9.orientation === "portrait"
                          ? "aspect-[4/5]"
                          : "aspect-[3/2]"
                      }
                      sizes="(max-width: 1024px) 100vw, 460px"
                      onOpen={handleOpen}
                    />
                  </ClipReveal>
                </div>
              )}
            </div>
          )}

          {/* Overflow grid so any additional plates configured later render automatically */}
          {overflowPlates.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {overflowPlates.map((plate, offset) => (
                <ClipReveal key={plate.id} duration={0.85} delay={offset * 0.05}>
                  <GalleryPlate
                    item={plate}
                    index={9 + offset}
                    aspectClass={
                      plate.orientation === "portrait"
                        ? "aspect-[4/5]"
                        : "aspect-[4/3]"
                    }
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
                    onOpen={handleOpen}
                  />
                </ClipReveal>
              ))}
            </div>
          )}
        </div>

        {/* Horizontal Numbered Archive Filmstrip (touch-scrollable on mobile) */}
        <div className="mt-14 border-t border-[rgba(243,242,238,0.10)] pt-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
              {gallerySection.filmstripLabel.toUpperCase()}
            </span>
            <span className="tabular-nums font-mono text-[11px] text-[rgba(243,242,238,0.46)]">
              {String(items.length).padStart(2, "0")} FRAMES
            </span>
          </div>

          <div
            role="list"
            aria-label="Gallery filmstrip thumbnails"
            className="flex gap-3 overflow-x-auto pb-2"
          >
            {items.map((item, idx) => (
              <button
                key={item.id}
                role="listitem"
                type="button"
                onClick={(event) => handleOpen(idx, event.currentTarget)}
                aria-label={`Jump to frame ${item.indexLabel}: ${item.caption}`}
                className="group flex w-36 shrink-0 flex-col gap-2 rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#111111] p-1.5 text-left transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:w-44"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#181818]">
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="176px"
                    className={`object-cover brightness-[0.76] transition-[filter,transform] duration-[240ms] group-hover:scale-[1.04] group-hover:brightness-95 ${
                      item.objectPosition ??
                      (item.orientation === "portrait" ? "object-[50%_20%]" : "object-center")
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between px-1 pb-0.5 font-mono text-[10px] text-[rgba(243,242,238,0.62)]">
                  <span className="tabular-nums text-[#F3F2EE]">
                    [{item.indexLabel}]
                  </span>
                  <span className="truncate">{item.category}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <GalleryLightbox
        items={items}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        onClose={() => setActiveIndex(null)}
        returnFocusRef={triggerRef}
      />
    </section>
  );
}
