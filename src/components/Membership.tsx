const plans = [
  {
    title: "1 Month",
    desc: "Starter membership for regular players.",
  },

  {
    title: "3 Months",
    desc: "Best for consistent sports training and fitness.",
  },

  {
    title: "6 Months",
    desc: "Long-term premium access and coaching support.",
  },
];

export default function Membership() {
  return (
    <section className="py-28 px-8">

      <h2 className="text-5xl font-bold text-center mb-16">
        Membership Plans
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-[#151515] border border-gray-800 rounded-3xl p-10 hover:border-[#39FF14] transition duration-500 hover:-translate-y-2"
          >
            <h3 className="text-3xl font-bold mb-6 text-[#39FF14]">
              {plan.title}
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              {plan.desc}
            </p>

            <a
              href="tel:9345946465"
              className="bg-[#39FF14] text-black px-6 py-3 rounded-xl font-bold inline-block"
            >
              Contact For Pricing
            </a>
          </div>
        ))}

      </div>
    </section>
  );
}