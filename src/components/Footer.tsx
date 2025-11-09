"use client";
import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--ep-dark)] text-gray-200 mt-12">
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="text-xl font-bold text-[var(--ep-green)]">EasyPaisa (Demo)</h4>
          <p className="text-sm text-gray-300 mt-2">Digital payments simplified. Demo site built with Next.js & Tailwind.</p>
        </div>

        <div>
          <h5 className="font-semibold mb-2">Quick Links</h5>
          <ul className="text-sm space-y-2 text-gray-300">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/terms">Terms</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold mb-2">Contact</h5>
          <p className="text-sm text-gray-300">Call: +92-xxxx-xxxxxx<br/>Email: <a className="text-[var(--ep-green)]" href="mailto:info@example.com">info@example.com</a></p>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} EasyPaisa — Demo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
