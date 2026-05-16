import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen text-white">

      <Navbar />

      <section className="py-28 px-8 text-center">

        <h1 className="text-6xl font-bold mb-14">
          Contact Us
        </h1>

        <div className="space-y-6 text-lg text-gray-300">

          <p>
            📞 9345946465
          </p>

          <p>
            📍 5/853A, Ponniamman Kovil Main Road,
            S.Kolathur, Maxworth Nagar,
            Kovilambakkam, Chennai – 600129
          </p>

          <p>
            Instagram: @gqubesportsarena
          </p>

        </div>

      </section>

      <Footer />

    </main>
  );
}