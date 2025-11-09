"use client";
import React, { useState } from "react";

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({name: "", email: "", message: ""});

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! (Demo) We received your message.");
    setForm({name: "", email: "", message: ""});
  };

  return (
    <section className="max-w-xl mx-auto bg-white p-6 rounded-2xl card-shadow">
      <h1 className="text-2xl font-bold text-[var(--ep-green)]">Contact Us</h1>
      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        <input name="name" value={form.name} onChange={onChange} placeholder="Your name" className="w-full border rounded px-3 py-2" required />
        <input name="email" type="email" value={form.email} onChange={onChange} placeholder="Email address" className="w-full border rounded px-3 py-2" required />
        <textarea name="message" value={form.message} onChange={onChange} placeholder="Message" rows={5} className="w-full border rounded px-3 py-2" required />
        <button type="submit" className="w-full bg-[var(--ep-green)] text-white py-2 rounded font-semibold">Send Message</button>
      </form>
    </section>
  );
};

export default ContactPage;
