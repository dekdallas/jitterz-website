export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#6B3A2A] mb-4">
        Contact Us
      </h1>
      <p className="text-[#7A6050] mb-12 text-lg">
        The easiest way to reach us is to call or stop by. We're a drive-thru — we love seeing you in person!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
        {/* Phone */}
        <a
          href="tel:+12504426277"
          className="flex flex-col items-start bg-[#6B3A2A] text-[#F5E6D0] rounded-xl p-6 hover:bg-[#7A6050] transition-colors min-h-[48px]"
        >
          <span className="text-3xl mb-3">📞</span>
          <span className="text-sm text-[#C8873A] font-semibold uppercase tracking-wider mb-1">Call Us</span>
          <span className="text-xl font-bold">(250) 442-6277</span>
          <span className="text-sm text-[#F5E6D0] mt-1 opacity-75">Tap to call on mobile</span>
        </a>

        {/* Email */}
        <a
          href="mailto:gfjitterz@gmail.com"
          className="flex flex-col items-start bg-[#F5E6D0] text-[#1A1008] rounded-xl p-6 hover:bg-[#e8d5bb] transition-colors"
        >
          <span className="text-3xl mb-3">✉️</span>
          <span className="text-sm text-[#C8873A] font-semibold uppercase tracking-wider mb-1">Email</span>
          <span className="text-base font-bold break-all">gfjitterz@gmail.com</span>
        </a>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/p/Jitterz-Espresso-and-Drive-Thru-100063619180957/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-start bg-[#F5E6D0] text-[#1A1008] rounded-xl p-6 hover:bg-[#e8d5bb] transition-colors"
        >
          <span className="text-3xl mb-3">👍</span>
          <span className="text-sm text-[#C8873A] font-semibold uppercase tracking-wider mb-1">Facebook</span>
          <span className="text-base font-bold">Jitterz Espresso and Drive-Thru</span>
          <span className="text-sm text-[#7A6050] mt-1">Follow us for updates</span>
        </a>

        {/* Address */}
        <a
          href="https://maps.google.com/?q=1573+Central+Ave,+Grand+Forks,+BC"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-start bg-[#F5E6D0] text-[#1A1008] rounded-xl p-6 hover:bg-[#e8d5bb] transition-colors"
        >
          <span className="text-3xl mb-3">📍</span>
          <span className="text-sm text-[#C8873A] font-semibold uppercase tracking-wider mb-1">Visit Us</span>
          <span className="text-base font-bold">1573 Central Ave</span>
          <span className="text-base">Grand Forks, BC V0H 1H0</span>
          <span className="text-sm text-[#7A6050] mt-1">Next to Dairy Queen on Hwy 3</span>
        </a>
      </div>

      {/* Map */}
      <div className="rounded-xl overflow-hidden border border-[#F5E6D0]">
        <iframe
          title="Jitterz Coffee location"
          src="https://maps.google.com/maps?q=1573+Central+Ave,+Grand+Forks,+BC&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
