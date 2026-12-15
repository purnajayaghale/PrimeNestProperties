
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a href="/" className="text-2xl font-bold text-slate-900">
          PrimeNest<span className="text-amber-600">.</span>
        </a>

        <div className="hidden gap-8 text-sm font-medium md:flex">
          <a href="/" className="text-amber-600">Home</a>
          <a href="/properties" className="hover:text-amber-600">Properties</a>
          <a href="/about" className="hover:text-amber-600">About</a>
          <a href="/contact" className="hover:text-amber-600">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="/login" className="text-sm font-semibold">
            Login
          </a>
          <a
            href="/register"
            className="rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-600"
          >
            Get Started
          </a>
        </div>

      </nav>
    </header>
  );
}
