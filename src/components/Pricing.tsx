export default function Pricing() {
  return (
    <section className="py-24 px-8 bg-[#111111]">

      <h2 className="text-4xl font-bold text-center mb-14">
        Pricing
      </h2>

      <div className="grid md:grid-cols-2 gap-10">

        <div className="bg-[#1a1a1a] p-10 rounded-2xl">
          <h3 className="text-3xl font-bold mb-6">
            Badminton
          </h3>

          <p className="text-gray-400 mb-3">
            Weekdays - ₹350/hr
          </p>

          <p className="text-gray-400">
            Weekends - ₹500/hr
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-10 rounded-2xl">
          <h3 className="text-3xl font-bold mb-6">
            Cricket Turf
          </h3>

          <p className="text-gray-400">
            ₹1200/hr
          </p>
        </div>

      </div>
    </section>
  );
}