export default function Testimonials() {
  return (
    <section className="py-24 px-8 bg-[#111111]">

      <h2 className="text-4xl font-bold text-center mb-14">
        Testimonials
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {[
          "Amazing badminton courts and coaching.",
          "Best cricket turf in Chennai.",
          "Professional atmosphere and great facilities."
        ].map((review) => (
          <div
            key={review}
            className="bg-[#1a1a1a] p-8 rounded-2xl"
          >
            <p className="text-gray-300">
              "{review}"
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}