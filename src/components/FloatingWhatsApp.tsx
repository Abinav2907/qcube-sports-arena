"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919345946465"
      target="_blank"
      className="fixed bottom-4 right-4 z-[99999999] bg-[#25D366] rounded-full text-white p-2"
    >
      <FaWhatsapp size={22} />
    </a>
  );
}