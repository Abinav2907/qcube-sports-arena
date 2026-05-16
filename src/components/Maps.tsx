export default function Maps() {
  return (
    <section className="py-20 px-6 bg-[#0f0f0f]">

      <h2 className="text-4xl md:text-5xl font-bold text-center mb-10">
        Find Us
      </h2>

      <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden border border-gray-800 glow">

        <iframe
          src="https://www.google.com/maps?q=Kovilambakkam,Chennai&output=embed"
          width="100%"
          height="450"
          loading="lazy"
          className="border-0"
        ></iframe>

      </div>

    </section>
  );
}