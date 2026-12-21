"use client";

import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = {
  images: string[];
  name: string;
};

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-[32px] bg-[#dfe8de] shadow-[0_24px_70px_rgba(23,35,29,0.12)] dark:bg-[#1b251f]">
        <Image
          key={current}
          src={current}
          alt={`${name} trong không gian nội thất gia đình — ảnh ${active + 1}`}
          width={1000}
          height={875}
          priority
          className="aspect-[1.08] h-full w-full object-cover"
        />
      </div>
      {images.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Ảnh sản phẩm">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Xem ảnh ${index + 1} của ${name}`}
              onClick={() => setActive(index)}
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