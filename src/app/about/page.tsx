import React from "react";

const AboutPage: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-[var(--ep-green)]">About EasyPaisa</h1>
      <p className="text-gray-700 leading-relaxed">
        This is a demo EasyPaisa-style site built with Next.js 15 and Tailwind CSS.
        EasyPaisa provides digital financial services that help millions of users send money, pay bills and shop.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg card-shadow">
          <h3 className="font-semibold text-[var(--ep-green)]">Our Mission</h3>
          <p className="mt-2 text-sm text-gray-600">To make financial services accessible and secure for everyone.</p>
        </div>
        <div className="bg-white p-6 rounded-lg card-shadow">
          <h3 className="font-semibold text-[var(--ep-green)]">Our Vision</h3>
          <p className="mt-2 text-sm text-gray-600">A cashless, inclusive economy powered by digital payments.</p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
