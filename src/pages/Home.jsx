import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Search,
  UsersRound,
} from "lucide-react";
import heroImage from "../assets/hero-working.png";

export default function Home() {
  return (
    <main
      id="home"
      className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-slate-950 text-white"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,46,22,.82)_0%,rgba(5,46,22,.68)_42%,rgba(2,6,23,.28)_72%,rgba(2,6,23,.42)_100%)]" />
      <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#86efac_0.8px,transparent_0.8px)] [background-size:24px_24px]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-56px)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-300/20 bg-green-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-green-200 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_12px_rgba(74,222,128,.8)]" />
            Opportunities across multiple roles
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Find work that
            <span className="block text-green-400">fits your ambition.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-green-50/75 sm:text-lg sm:leading-8">
            Discover meaningful opportunities, connect with top companies, and
            take the next confident step in your career journey.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/login"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-green-400 px-7 text-base font-bold text-green-950 shadow-xl shadow-green-950/20 transition hover:-translate-y-0.5 hover:bg-green-300 focus:outline-none focus:ring-4 focus:ring-green-300/30"
            >
              Explore opportunities <ArrowRight size={19} />
            </Link>
            <Link
              to="/signup"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 text-base font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-950"
            >
              Create an account
            </Link>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/15 px-4 py-3 backdrop-blur">
              <Search size={18} className="shrink-0 text-green-300" />
              <div>
                <p className="text-sm font-bold">Smart search</p>
                <p className="mt-0.5 text-xs text-green-50/55">
                  Find the right role
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/15 px-4 py-3 backdrop-blur">
              <Building2 size={18} className="shrink-0 text-green-300" />
              <div>
                <p className="text-sm font-bold">Top companies</p>
                <p className="mt-0.5 text-xs text-green-50/55">
                  Trusted employers
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/15 px-4 py-3 backdrop-blur">
              <CheckCircle2 size={18} className="shrink-0 text-green-300" />
              <div>
                <p className="text-sm font-bold">Easy applications</p>
                <p className="mt-0.5 text-xs text-green-50/55">
                  Apply with confidence
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 text-xs font-semibold text-green-50/55">
            <span className="flex items-center gap-2">
              <UsersRound size={15} className="text-green-300" /> Candidate
              profiles
            </span>
            <span className="flex items-center gap-2">
              <BriefcaseBusiness size={15} className="text-green-300" /> Career
              opportunities
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
