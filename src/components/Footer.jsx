import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  Twitter,
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "/#home" },
    { label: "Explore jobs", href: "/#jobs" },
    { label: "About us", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  const platformLinks = [
    { label: "Browse jobs", href: "/jobs/category/1" },
    { label: "Post a job", href: "/post" },
    { label: "My applications", href: "/my/applications" },
    { label: "Recruiter dashboard", href: "/recruiter/dashboard" },
  ];

  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white shadow-lg shadow-green-600/20">
                <BriefcaseBusiness size={21} />
              </span>
              <span className="text-xl font-bold tracking-tight">
                Recruit
                <span className="text-green-400">Pro</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Connecting talented professionals with meaningful opportunities
              and helping growing companies build stronger teams.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:border-green-500/50 hover:bg-green-500/10 hover:text-green-400"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:border-green-500/50 hover:bg-green-500/10 hover:text-green-400"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:border-green-500/50 hover:bg-green-500/10 hover:text-green-400"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <nav>
            <h2 className="text-sm font-bold text-white">Explore</h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-green-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <h2 className="text-sm font-bold text-white">Platform</h2>
            <ul className="mt-5 space-y-3">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-400 transition hover:text-green-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold text-white">Contact</h2>
            <div className="mt-5 space-y-4">
              <a
                href="mailto:support@recruitment.com"
                className="group flex items-start gap-3 text-sm text-slate-400 transition hover:text-green-400"
              >
                <Mail size={17} className="mt-0.5 shrink-0" />
                <span>support@recruitment.com</span>
              </a>
              <a
                href="https://maps.google.com/?q=Addis+Ababa,+Ethiopia"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3 text-sm text-slate-400 transition hover:text-green-400"
              >
                <MapPin size={17} className="mt-0.5 shrink-0" />
                <span>Addis Ababa, Ethiopia</span>
              </a>
            </div>

            <a
              href="mailto:support@recruitment.com"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-green-400"
            >
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RecruitPro. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="transition hover:text-slate-300">
              Privacy
            </a>
            <a href="#" className="transition hover:text-slate-300">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
