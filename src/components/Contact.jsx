import { useState } from "react";
import { profile } from "../data/content";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-container py-24">
      <p className="flex items-center gap-3 text-sm text-muted">
        <span className="h-px w-8 bg-accent" />
        Contacts
      </p>

      <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <h2 className="text-3xl font-bold leading-tight text-ink sm:text-4xl">
          Have a project?
          <br />
          Let's talk!
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {["name", "email"].map((field) => (
            <input
              key={field}
              type={field === "email" ? "email" : "text"}
              name={field}
              required
              placeholder={field === "name" ? "Name" : "Email"}
              value={form[field]}
              onChange={handleChange}
              className="w-full border-b border-line bg-transparent py-2 text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          ))}
          <textarea
            name="message"
            required
            rows={3}
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            className="w-full resize-none border-b border-line bg-transparent py-2 text-ink placeholder:text-muted focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
