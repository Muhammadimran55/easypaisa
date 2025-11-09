import React from "react";
import Image from "next/image";
import Link from "next/link";

const HomePage: React.FC = () => {
  return (
    <div className="space-y-10">

      {/* HERO */}
      <section className="relative rounded-2xl overflow-hidden card-shadow">
        <div className="relative h-64 md:h-96">
          <Image src="/hero.jpg" alt="EasyPaisa Hero" fill style={{ objectFit: "cover" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(0,176,80,0.85)] via-[rgba(0,176,80,0.6)] to-transparent"></div>

          <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-16 z-10">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white max-w-2xl leading-tight">
              Payments made simple. Safe. Fast. Everywhere.
            </h1>
            <p className="mt-3 text-white/90 max-w-lg">Send money, pay bills, scan & pay, and more — all from your pocket.</p>
            <div className="mt-6 flex gap-3">
              <Link href="/get-app" className="bg-white text-[var(--ep-green)] px-4 py-2 rounded-md font-semibold shadow">Get the App</Link>
              <Link href="/about" className="border border-white/40 text-white px-4 py-2 rounded-md hover:bg-white/10 transition">About EasyPaisa</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="font-semibold text-[var(--ep-green)]">Send Money</h3>
          <p className="mt-2 text-sm text-gray-600">Instant transfers to family & friends across Pakistan.</p>
        </div>
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="font-semibold text-[var(--ep-green)]">Pay Bills</h3>
          <p className="mt-2 text-sm text-gray-600">Electricity, gas, phone and more — in one place.</p>
        </div>
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="font-semibold text-[var(--ep-green)]">Scan & Pay</h3>
          <p className="mt-2 text-sm text-gray-600">QR payments for merchants — fast & secure.</p>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="bg-white rounded-2xl p-6 card-shadow">
        <div className="md:flex md:items-center md:gap-6">
          <div className="md:flex-1">
            <h2 className="text-2xl font-bold">About EasyPaisa</h2>
            <p className="mt-3 text-gray-700">EasyPaisa is a leading digital payments platform in Pakistan (demo). We bring safe, accessible financial services to millions.</p>
            <Link href="/about" className="inline-block mt-4 text-[var(--ep-green)] font-semibold">Read More →</Link>
          </div>
          <div className="md:w-64 md:h-40 mt-6 md:mt-0 relative rounded-lg overflow-hidden">
            <Image src="/feature.jpg" alt="EasyPaisa feature" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-[var(--ep-green)] text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:justify-between md:items-center gap-6">
        <div>
          <h3 className="text-xl font-bold">Need help or want to partner?</h3>
          <p className="mt-2 text-white/90">Reach out to our business development team.</p>
        </div>
        <div>
          <Link href="/contact" className="bg-white text-[var(--ep-green)] px-5 py-2 rounded-md font-semibold">Contact Us</Link>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
