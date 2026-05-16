import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 pt-16 pb-10 px-6 mt-10">

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>

          <h2 className="text-3xl font-bold text-[#39FF14] mb-5">
            GQube Sports Arena
          </h2>

          <p className="text-gray-400 leading-8 text-sm">
            Premium sports destination in Chennai for football,
            badminton, cricket and professional coaching.
          </p>

        </div>

        {/* Quick Links */}
        <div>

          <h3 className="text-xl font-bold mb-5">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-gray-400 text-sm">

            <Link href="/">Home</Link>

            <Link href="/about">About</Link>

            <Link href="/gallery">Gallery</Link>

            <Link href="/contact">Contact</Link>

          </div>

        </div>

        {/* Timings */}
        <div>

          <h3 className="text-xl font-bold mb-5">
            Timings
          </h3>

          <div className="space-y-3 text-gray-400 text-sm leading-7">

            <p>Weekdays: 6 AM – 11 PM</p>

            <p>Weekend: 24 Hours Open</p>

            <p>Coaching: 4 PM – 6 PM</p>

          </div>

        </div>

        {/* Contact */}
        <div>

          <h3 className="text-xl font-bold mb-5">
            Contact
          </h3>

          <div className="space-y-4 text-gray-400 text-sm leading-7">

            <p>
              📞 9345946465
            </p>

            <p>
              📍 Kovilambakkam, Chennai
            </p>

            <div className="flex items-center gap-4 text-2xl pt-2">

              <a
                href="https://instagram.com/gqubesportsarena"
                target="_blank"
                className="hover:text-[#39FF14] transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/919345946465"
                target="_blank"
                className="hover:text-[#39FF14] transition"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm">
        © 2026 GQube Sports Arena. All Rights Reserved.
      </div>

    </footer>
  );
}