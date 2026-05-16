import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen text-white">

      <Navbar />

      <section className="py-28 px-8 text-center max-w-5xl mx-auto">

        <h1 className="text-6xl font-bold mb-10">
          About GQube Sports Arena
        </h1>

        <p className="text-gray-300 text-lg leading-9">
          GQube Sports Arena is a premium sports and fitness destination
          located in Chennai. We provide world-class badminton courts,
          cricket turf facilities, coaching programs, memberships and
          sports experiences for players of all ages.
        </p>

      </section>

      <Footer />

    </main>
  );
}