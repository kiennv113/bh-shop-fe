"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ProductGalleryProps = {
  images: string[];
  name: string;
};

const arrowClass =
  "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#17231d] shadow-[0_8px_24px_rgba(23,35,29,0.2)] backdrop-blur transition hover:bg-white active:scale-95 disabled:pointer-events-none disabled:opacity-0 dark:bg-[#17231d]/85 dark:text-white dark:hover:bg-[#17231d]";

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const hasMany = images.length > 1;

  // Vuốt trên điện thoại là cuộn ngang sẵn có của trình duyệt, nên vị trí cuộn quyết định ảnh đang xem.
  function handleScroll() {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setActive(Math.round(track.scrollLeft / track.clientWidth));
  }

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track || index < 0 || index >= images.length) return;
    track.scrollTo({ left: index * track.clientWidth });
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo(event.key === "ArrowLeft" ? active - 1 : active + 1);
  }

  // Giữ ảnh nhỏ đang chọn nằm giữa dải ảnh mà không làm cuộn cả trang.
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[active] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <div
      className="flex min-w-0 flex-col gap-3"
      role="region"
      aria-roledescription="carousel"
      aria-label={`Ảnh sản phẩm ${name}`}
      onKeyDown={handleKeyDown}
    >
      <div className="relative overflow-hidden rounded-[32px] bg-[#dfe8de] shadow-[0_24px_70px_rgba(23,35,29,0.12)] dark:bg-[#1b251f]">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          tabIndex={0}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, index) => (
            <div key={`${image}-${index}`} className="relative aspect-[1.08] w-full shrink-0 snap-center snap-always">
              <Image
                src={image}
                alt={`${name} trong không gian nội thất gia đình — ảnh ${index + 1}`}
                fill
                sizes="(min-width: 1280px) 650px, (min-width: 1024px) 52vw, 100vw"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {hasMany ? (
          <>
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label="Ảnh trước"
              className={`${arrowClass} left-3`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === images.length - 1}
              aria-label="Ảnh sau"
              className={`${arrowClass} right-3`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <p className="absolute bottom-3 right-4 rounded-full bg-[#17231d]/75 px-3 py-1 text-xs font-semibold text-white">
              {active + 1} / {images.length}
            </p>
          </>
        ) : null}
      </div>

      {hasMany ? (
        <div ref={thumbsRef} className="relative flex gap-2 overflow-x-auto p-1">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              aria-current={index === active}
              aria-label={`Xem ảnh ${index + 1} của ${name}`}
              onClick={() => goTo(index)}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#dfe8de] transition dark:bg-[#1b251f] ${
                index === active
                  ? "ring-2 ring-[#2f6f4e] ring-offset-2 ring-offset-[#f4f7f2] dark:ring-[#83c89f] dark:ring-offset-[#101713]"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={image} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
