import Navbar from "./components/Navbar";
const properties = [
  {
    id: 1,
    name: "Modern Family Residence",
    location: "Bhaisepati, Lalitpur",
    price: "NPR 2.8 Cr",
    type: "For Sale",
    beds: 4,
    baths: 3,
    area: "2,500 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900",
  },
  {
    id: 2,
    name: "Luxury City Apartment",
    location: "Baluwatar, Kathmandu",
    price: "NPR 85,000/mo",
    type: "For Rent",
    beds: 3,
    baths: 2,
    area: "1,600 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
  },
  {
    id: 3,
    name: "Premium Private Villa",
    location: "Budhanilkantha, Kathmandu",
    price: "NPR 4.5 Cr",
    type: "For Sale",
    beds: 5,
    baths: 4,
    area: "3,200 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-bold tracking-tight text-slate-900">
            PrimeNest<span className="text-amber-600">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#" className="text-amber-600">Home</a>
            <a href="#properties" className="hover:text-amber-600">Properties</a>
            <a href="#about" className="hover:text-amber-600">About</a>
            <a href="#contact" className="hover:text-amber-600">Contact</a>
          </div>

          <a
            href="#contact"
            className="rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-600"
          >
            List Your Property
          </a>
        </nav>
      </header>

      <section className="relative flex min-height: 570px; items-center bg-slate-900">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800')",
          }}
        />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Find your place in Nepal
          </p>

          <h1 className="max-w-3xl text-5xl font-bold leading-tight text-white md:text-7xl">
            Discover a place
            <br />
            you'll call <span className="text-amber-400">home.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-200">
            Explore exceptional properties, discover new opportunities,
            and find the perfect space for your next chapter.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#properties"
              className="rounded-md bg-amber-500 px-8 py-4 font-semibold text-slate-950 hover:bg-amber-400"
            >
              Explore Properties →
            </a>
            <a
              href="#about"
              className="rounded-md border border-white/50 px-8 py-4 font-semibold text-white hover:bg-white hover:text-slate-900"
            >
              Discover PrimeNest
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 rounded-xl border border-gray-200 bg-white p-6 shadow-xl md:grid-cols-4">
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Location
            </label>
            <input
              placeholder="Kathmandu, Lalitpur..."
              className="w-full rounded-md border border-gray-200 p-3 outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Property Type
            </label>
            <select className="w-full rounded-md border border-gray-200 bg-white p-3 outline-none focus:border-amber-500">
              <option>All Properties</option>
              <option>House</option>
              <option>Apartment</option>
              <option>Land</option>
              <option>Villa</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Purpose
            </label>
            <select className="w-full rounded-md border border-gray-200 bg-white p-3 outline-none focus:border-amber-500">
              <option>Buy or Rent</option>
              <option>Buy</option>
              <option>Rent</option>
            </select>
          </div>

          <div className="flex items-end">
            <a
              href="#properties"
              className="w-full rounded-md bg-slate-900 p-3 text-center font-semibold text-white hover:bg-amber-600"
            >
              Search Properties
            </a>
          </div>
        </div>
      </section>

      <section id="properties" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
              Curated for you
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              Featured Properties
            </h2>
            <p className="mt-3 text-gray-500">
              Explore selected properties across Kathmandu Valley.
            </p>
          </div>
          <a href="#contact" className="font-semibold text-amber-700 hover:underline">
            View all properties →
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <article
              key={property.id}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-60">
                <img
                  src={property.image}
                  alt={property.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-md bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950">
                  {property.type}
                </span>
              </div>

              <div className="p-6">
                <p className="text-sm text-gray-500">
                  📍 {property.location}
                </p>
                <h3 className="mt-3 text-xl font-bold">{property.name}</h3>
                <p className="mt-3 text-2xl font-bold text-amber-700">
                  {property.price}
                </p>

                <div className="mt-5 flex justify-between border-t border-gray-100 pt-4 text-sm text-gray-500">
                  <span>{property.beds} Beds</span>
                  <span>{property.baths} Baths</span>
                  <span>{property.area}</span>
                </div>

                <a
                  href="#contact"
                  className="mt-6 block rounded-md border border-slate-900 py-3 text-center font-semibold hover:bg-slate-900 hover:text-white"
                >
                  View Property
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-400">
              About PrimeNest
            </p>
            <h2 className="text-4xl font-bold leading-tight">
              More than property.
              <br />
              A place to belong.
            </h2>
            <p className="mt-6 leading-8 text-gray-300">
              PrimeNest Properties aims to make real estate discovery in
              Nepal simpler, more transparent and more accessible.
              Whether you are buying, renting or listing a property,
              we're building a better way to find your next opportunity.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-md bg-amber-500 px-7 py-4 font-semibold text-slate-950 hover:bg-amber-400"
            >
              Get in Touch
            </a>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-xl bg-white/10 p-7">
              <p className="text-4xl font-bold text-amber-400">01</p>
              <p className="mt-3 font-semibold">Find Properties</p>
            </div>
            <div className="rounded-xl bg-white/10 p-7">
              <p className="text-4xl font-bold text-amber-400">02</p>
              <p className="mt-3 font-semibold">Compare Options</p>
            </div>
            <div className="rounded-xl bg-white/10 p-7">
              <p className="text-4xl font-bold text-amber-400">03</p>
              <p className="mt-3 font-semibold">Connect with Owners</p>
            </div>
            <div className="rounded-xl bg-white/10 p-7">
              <p className="text-4xl font-bold text-amber-400">04</p>
              <p className="mt-3 font-semibold">Discover Opportunities</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-white px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 border-b border-gray-200 pb-8 md:flex-row">
          <div>
            <h2 className="text-2xl font-bold">
              PrimeNest<span className="text-amber-600">.</span>
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Your next chapter starts here.
            </p>
          </div>

          <div>
            <p className="font-semibold">Contact</p>
            <p className="mt-2 text-sm text-gray-500">
              Kathmandu, Nepal
            </p>
            <p className="text-sm text-gray-500">
              Email: info@primenest.com
            </p>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-7xl text-sm text-gray-400">
          © {new Date().getFullYear()} PrimeNest Properties. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
