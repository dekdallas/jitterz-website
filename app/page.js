import Link from "next/link";

function getOpenStatus() {
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "America/Vancouver" })
  );
  const hour = now.getHours();
  const minute = now.getMinutes();
  const totalMinutes = hour * 60 + minute;
  return totalMinutes >= 360 && totalMinutes < 960;
}

export default function Home() {
  const isOpen = getOpenStatus();

  return (
    <>
      {/* Hero */}
      <section className="bg-[#6B3A2A] text-[#F5E6D0] py-24 px-4 text-center">
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-bold mb-4">
          Jitterz Coffee & Espresso
        </h1>
        <p className="text-[#C8873A] text-lg md:text-xl mb-8 italic">
          Grand Forks' Favourite Drive-Thru Coffee
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/menu"
            className="bg-[#C8873A] text-white px-8 py-4 rounded-lg text-base font-semibold hover:bg-[#b87830] transition-colors min-h-[48px] flex items-center justify-center"
          >
            See Our Menu
          </Link>
          <Link
            href="/hours"
            className="border border-[#F5E6D0] text-[#F5E6D0] px-8 py-4 rounded-lg text-base font-semibold hover:bg-[#7A6050] transition-colors min-h-[48px] flex items-center justify-center"
          >
            Hours & Location
          </Link>
        </div>
      </section>

      {/* Open/Closed status */}
      <section className="bg-[#F5E6D0] py-6 px-4 text-center">
        <span
          className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
            isOpen ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {isOpen ? "Open Now" : "Closed"} — Mon–Sun 6:00 AM – 4:00 PM
        </span>
        <p className="mt-2 text-[#7A6050] text-sm">
          <a href="tel:+12504426277" className="hover:text-[#6B3A2A] underline">
            (250) 442-6277
          </a>{" "}
          · 1573 Central Ave, Grand Forks, BC
        </p>
      </section>

      {/* Why Jitterz */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-center text-[#6B3A2A] mb-10">
          Why Jitterz?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-[#F5E6D0] rounded-xl p-6">
            <div className="text-4xl mb-3">☕</div>
            <h3 className="font-semibold text-lg text-[#6B3A2A] mb-2">Local Favourite</h3>
            <p className="text-[#7A6050] text-sm">
              "The only place for good coffee in Grand Forks." Rated 4.7 stars by over 144 happy customers.
            </p>
          </div>
          <div className="bg-[#F5E6D0] rounded-xl p-6">
            <div className="text-4xl mb-3">🚗</div>
            <h3 className="font-semibold text-lg text-[#6B3A2A] mb-2">Fast Drive-Thru</h3>
            <p className="text-[#7A6050] text-sm">
              Friendly and fast service — in and out in minutes. Perfect for locals and Hwy 3 travellers alike.
            </p>
          </div>
          <div className="bg-[#F5E6D0] rounded-xl p-6">
            <div className="text-4xl mb-3">📅</div>
            <h3 className="font-semibold text-lg text-[#6B3A2A] mb-2">Open Every Day</h3>
            <p className="text-[#7A6050] text-sm">
              7 days a week, 6 AM to 4 PM. We're here when you need your morning fix — no exceptions.
            </p>
          </div>
        </div>
      </section>

      {/* Mojo 360 Callout */}
      <section className="bg-[#6B3A2A] text-[#F5E6D0] py-16 px-4 text-center">
        <p className="text-[#C8873A] uppercase tracking-widest text-xs font-semibold mb-2">
          Signature Drink
        </p>
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold mb-4">
          The Mojo 360
        </h2>
        <p className="max-w-md mx-auto mb-6">
          Our famous blended mocha topped with whipped cream. Customers call it{" "}
          <em>"the best drink in the world"</em> — and we tend to agree.
        </p>
        <Link
          href="/menu"
          className="bg-[#C8873A] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#b87830] transition-colors inline-flex items-center min-h-[48px]"
        >
          See Full Menu
        </Link>
      </section>

      {/* Map */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#6B3A2A] mb-4">
          Find Us on Hwy 3
        </h2>
        <p className="text-[#7A6050] mb-6">
          1573 Central Ave, Grand Forks, BC — next to Dairy Queen.
        </p>
        <a
          href="https://maps.google.com/?q=1573+Central+Ave,+Grand+Forks,+BC"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-[48px] bg-[#F5E6D0] text-[#6B3A2A] px-6 py-3 rounded-lg font-semibold hover:bg-[#C8873A] hover:text-white transition-colors"
        >
          Get Directions
        </a>
      </section>
    </>
  );
}
