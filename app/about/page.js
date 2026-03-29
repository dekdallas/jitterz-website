export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#6B3A2A] mb-6">
        Our Story
      </h1>

      <div className="prose prose-lg max-w-none text-[#1A1008] space-y-6">
        <p className="text-xl text-[#7A6050] italic leading-relaxed">
          "Not many coffee shops in this town — so refreshing."
        </p>

        <p>
          Jitterz Coffee & Espresso is Grand Forks' favourite drive-thru coffee hut, tucked right
          on Highway 3 in the heart of British Columbia's sunny Boundary region. We're a small,
          local business — and proud of it.
        </p>

        <p>
          We started Jitterz because Grand Forks deserved a great coffee spot. Not a chain, not a
          franchise — just a friendly face, a proper espresso, and fast service that gets you back
          on the road. Whether you're a local heading to work at 6 AM or a traveller rolling through
          on Hwy 3, we're here for you.
        </p>

        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#6B3A2A] mt-10">
          Quality You Can Taste
        </h2>
        <p>
          We source our beans from{" "}
          <strong className="text-[#6B3A2A]">Cherry Hill Coffee</strong>, a roaster we trust to
          deliver consistent, flavourful coffee every single day. From a classic Americano to our
          legendary Mojo 360, every drink is made with care — even when there's a lineup at the
          window.
        </p>

        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#6B3A2A] mt-10">
          A Grand Forks Institution
        </h2>
        <p>
          Over the years, Jitterz has become a bit of a community hub. Locals stop in every morning.
          Hwy 3 travellers make us a regular pit stop. Our Google rating sits at 4.7 out of 5 — and
          customers tell us things like:
        </p>

        <blockquote className="border-l-4 border-[#C8873A] pl-5 italic text-[#7A6050] space-y-3">
          <p>"I would take Jitterz over Starbucks any day."</p>
          <p>"The Mojo 360 — best drink in the world."</p>
          <p>"Friendly and fast service. Cute little drive-through coffee shop."</p>
        </blockquote>

        <p>
          We're open 7 days a week, 6 AM to 4 PM — rain, shine, or Boundary Country winter.
          Come find us next to Dairy Queen on Central Ave. We'll have your order ready before
          you know it.
        </p>
      </div>
    </div>
  );
}
