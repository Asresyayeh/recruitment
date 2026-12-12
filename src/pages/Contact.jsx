import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Send,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const contactItems = [
    {
      icon: Mail,
      label: "Email us",
      value: "support@recruitment.com",
      href: "mailto:support@recruitment.com",
    },
    {
      icon: Phone,
      label: "Call us",
      value: "+251 900 000 000",
      href: "tel:+251900000000",
    },
    {
      icon: MapPin,
      label: "Visit us",
      value: "Addis Ababa, Ethiopia",
      href: "https://maps.google.com/?q=Addis+Ababa,+Ethiopia",
    },
  ];

  return (
    <main
      id="contact"
      className="relative min-h-screen overflow-hidden bg-slate-50 px-4 py-16 text-slate-900 sm:px-6 lg:py-24"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-200/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 translate-x-1/3 translate-y-1/3 rounded-full bg-emerald-100 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-green-700 shadow-sm">
            <MessageSquareText size={14} /> Contact support
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Let&apos;s start a conversation
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-500">
            Have a question, partnership idea, or need help? Send us a message
            and our team will get back to you.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
          <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
            <aside className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-slate-950 p-7 text-white sm:p-9 lg:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[38px] border-white/5" />

              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-300">
                  Get in touch
                </p>
                <h2 className="mt-3 text-3xl font-bold">
                  We&apos;re here to help
                </h2>
                <p className="mt-4 text-sm leading-7 text-green-50/70">
                  Whether you&apos;re hiring, searching for a role, or just have
                  a question, our team is ready to assist.
                </p>

                <div className="mt-8 space-y-3">
                  {contactItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={
                          item.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          item.href.startsWith("http")
                            ? "noreferrer"
                            : undefined
                        }
                        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-green-300/40 hover:bg-white/10"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-green-300">
                          <Icon size={18} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-green-200/70">
                            {item.label}
                          </span>
                          <span className="mt-1 block truncate text-sm font-bold text-white">
                            {item.value}
                          </span>
                        </span>
                        <ArrowRight
                          size={16}
                          className="ml-auto shrink-0 text-green-300 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                        />
                      </a>
                    );
                  })}
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-green-200/60">
                    Response time
                  </p>
                  <p className="mt-2 text-sm text-green-50/70">
                    Usually within one business day
                  </p>
                </div>
              </div>
            </aside>

            <section className="p-6 sm:p-9 lg:p-10">
              {submitted ? (
                <div className="flex min-h-[480px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <CheckCircle2 size={32} />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold text-slate-950">
                    Message sent successfully
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                    Thank you for reaching out. A member of our team will
                    contact you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-green-600 hover:text-green-700"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-green-700">
                      Send a message
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-950">
                      How can we help?
                    </h2>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Full name
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Email address
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What can we help you with?"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="6"
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us more about your inquiry..."
                      className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-green-700/20 transition hover:-translate-y-0.5 hover:bg-green-800"
                  >
                    <Send size={17} /> Send message
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
