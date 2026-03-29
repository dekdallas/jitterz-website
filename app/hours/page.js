function getOpenStatus() {
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "America/Vancouver" })
  );
  const hour = now.getHours();
  const minute = now.getMinutes();
  const totalMinutes = hour * 60 + minute;
  return totalMinutes >= 360 && totalMinutes < 960;
}

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function HoursPage() {
  const isOpen = getOpenStatus();

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#6B3A2A] mb-8">
        Hours & Location
      </h1>

      {/* Open/Closed */}
      <div
        className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-base font-semibold mb-10 ${
          isOpen ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        }`}
      >
        <span className={`w-2.5 h-2.5 rounded-full ${isOpen ? "bg-green-500" : "bg-red-500"}`} />
        {isOpen ? "Open Right Now" : "Currently Closed"}
      </div>

      {/* Hours table */}
      <div className="bg-[#F5E6D0] rounded-xl overflow-hidden mb-12">
        <div className="bg-[#6B3A2A] text-[#F5E6D0] px-6 py-4">
          <h2 className="font-[family-name:var(--font-playfair)] text-xl font-bold">
            Weekly Hours
          </h2>
        </div>
        <ul className="divide-y divide-[#e8d5bb]">
          {days.map((day) => (
            <li key={day} className="flex justify-between px-6 py-4 text-[#1A1008]">
              <span className="font-medium">{day}</span>
              <span className="text-[#6B3A2A] font-semibold">6:00 AM – 4:00 PM</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Location */}
      <div className="mb-12">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#6B3A2A] mb-4">
          Location
        </h2>
        <p className="text-[#1A1008] text-lg mb-1">1573 Central Ave</p>
        <p className="text-[#1A1008] text-lg mb-4">Grand Forks, BC V0H 1H0</p>
        <p className="text-[#7A6050] mb-6">
          Located on Hwy 3 — look for us next to Dairy Queen.
        </p>
        <a
          href="https://maps.google.com/?q=1573+Central+Ave,+Grand+Forks,+BC"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-[48px] bg-[#6B3A2A] text-[#F5E6D0] px-6 py-3 rounded-lg font-semibold hover:bg-[#7A6050] transition-colors"
        >
          Open in Google Maps
        </a>
      </div>

      {/* Embedded map */}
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
