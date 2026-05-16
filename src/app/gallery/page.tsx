import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function GalleryPage() {
  return (
    <main className="min-h-screen text-white">

      <Navbar />

      <section className="py-24 px-8">

        <h1 className="text-6xl font-bold text-center mb-16">
          Arena Gallery
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <img src="/images/gallery1.jpg" className="rounded-2xl h-80 w-full object-cover hover:scale-105 transition duration-500" />

          <img src="/images/gallery2.jpg" className="rounded-2xl h-80 w-full object-cover hover:scale-105 transition duration-500" />

          <img src="/images/gallery3.jpg" className="rounded-2xl h-80 w-full object-cover hover:scale-105 transition duration-500" />

        </div>

      </section>

      <Footer />

    </main>
  );
}