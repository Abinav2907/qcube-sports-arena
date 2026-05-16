"use client";

import { useState } from "react";

export default function GalleryPreview() {

  const images = [
    "/images/gallery1.jpg",
    "/images/gallery2.jpg",
    "/images/gallery3.jpg",
  ];

  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="py-20 px-6">

      <h2 className="text-4xl md:text-5xl font-bold text-center mb-10">
        Arena Gallery
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {images.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-3xl cursor-pointer glow"
            onClick={() => setSelected(image)}
          >

            <img
              src={image}
              className="h-[420px] w-full object-cover hover:scale-110 transition duration-700"
            />

          </div>
        ))}

      </div>

      {selected && (
        <div
          className="fixed inset-0 bg-black/90 z-[999999] flex items-center justify-center px-6"
          onClick={() => setSelected(null)}
        >

          <img
            src={selected}
            className="max-h-[90vh] rounded-3xl"
          />

        </div>
      )}

    </section>
  );
}