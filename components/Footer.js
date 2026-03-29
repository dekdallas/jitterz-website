import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#6B3A2A] text-[#F5E6D0] mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        {/* Brand */}
        <div>
          <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold mb-2">
            Jitterz Coffee & Espresso
          </h3>
          <p className="text-[#C8873A] italic">Grand Forks' Favourite Drive-Thru Coffee</p>
        </div>

        {/* Contact & Location */}
        <div>
          <h4 className="font-semibold mb-2 text-[#C8873A]">Find Us</h4>
          <p>1573 Central Ave</p>
          <p>Grand Forks, BC V0H 1H0</p>
          <a
            href="tel:+12504426277"
            className="block mt-2 hover:text-[#C8873A] transition-colors"
          >
            (250) 442-6277
          </a>
        </div>

        {/* Hours & Social */}
        <div>
          <h4 className="font-semibold mb-2 text-[#C8873A]">Hours</h4>
          <p>Monday – Sunday</p>
          <p>6:00 AM – 4:00 PM</p>
          <a
            href="https://www.facebook.com/p/Jitterz-Espresso-and-Drive-Thru-100063619180957/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 hover:text-[#C8873A] transition-colors underline underline-offset-2"
          >
            Facebook
          </a>
        </div>
      </div>

      <div className="border-t border-[#7A6050] text-center py-4 text-xs text-[#7A6050]">
        © {new Date().getFullYear()} Jitterz Coffee & Espresso. All rights reserved.
      </div>
    </footer>
  );
}
