const hotDrinks = [
  "Espresso",
  "Americano",
  "Latte",
  "Cappuccino",
  "Chai Latte",
  "Tiger Spiced Chai",
  "Hot Chocolate",
  "Matcha Latte",
];

const coldDrinks = [
  { name: "Iced Macchiato" },
  { name: "Iced Latte" },
  { name: "Mocha Freeze" },
  { name: "Mojo 360", signature: true, note: "Blended mocha with whipped cream — fan favourite" },
  { name: "Frappe" },
  { name: "Smoothie" },
];

const milkOptions = [
  "Soy milk (extra charge)",
  "Almond milk (extra charge)",
  "Lactose-free options available",
];

function Section({ title, children }) {
  return (
    <div className="mb-12">
      <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#6B3A2A] mb-6 pb-2 border-b border-[#F5E6D0]">
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#6B3A2A] mb-2">
        Our Menu
      </h1>
      <p className="text-[#7A6050] mb-12">
        Made with Cherry Hill Coffee Beans. Ask about seasonal specials.
      </p>

      <Section title="Hot Drinks">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {hotDrinks.map((drink) => (
            <li
              key={drink}
              className="bg-[#F5E6D0] rounded-lg px-4 py-3 text-[#1A1008] font-medium"
            >
              {drink}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Cold Drinks">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {coldDrinks.map((drink) => (
            <li
              key={drink.name}
              className={`rounded-lg px-4 py-3 font-medium ${
                drink.signature
                  ? "bg-[#6B3A2A] text-[#F5E6D0] col-span-1 sm:col-span-2"
                  : "bg-[#F5E6D0] text-[#1A1008]"
              }`}
            >
              <span>{drink.name}</span>
              {drink.signature && (
                <span className="ml-2 text-xs bg-[#C8873A] text-white px-2 py-0.5 rounded-full">
                  ⭐ Signature
                </span>
              )}
              {drink.note && (
                <p className="text-sm text-[#C8873A] mt-1 font-normal">{drink.note}</p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Milk Options">
        <ul className="space-y-2">
          {milkOptions.map((option) => (
            <li key={option} className="text-[#7A6050] flex items-start gap-2">
              <span className="text-[#C8873A] mt-0.5">•</span>
              {option}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Food">
        <p className="text-[#7A6050]">
          Light bites and pastries available. Selection varies — ask us when you pull up!
        </p>
      </Section>

      <p className="text-sm text-[#7A6050] italic border-t border-[#F5E6D0] pt-6">
        Prices not listed — give us a call at{" "}
        <a href="tel:+12504426277" className="underline hover:text-[#6B3A2A]">
          (250) 442-6277
        </a>{" "}
        or stop by for details.
      </p>
    </div>
  );
}
