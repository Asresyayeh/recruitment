import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CircleCheck,
  CircleX,
  Clock3,
  FileText,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";

export default function RecruiterDashboard() {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompany();
  }, []);

  const fetchCompany = async () => {
    try {
      const res = await api.get("/companies");
      setCompany(
        res.data?.company ||
          res.data?.data ||
          (res.data?.name ? res.data : null),
      );
    } catch (error) {
      console.error("Error fetching company:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-56px)] items-center justify-center bg-gradient-to-br from-green-950 via-green-900 to-black text-white">
        <div
          className="flex items-center gap-3 text-sm text-green-100/80"
          role="status"
        >
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-green-200/30 border-t-green-300" />
          Loading your workspace...
        </div>
      </div>
    );
  }

  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-10 sm:px-6 lg:py-14">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />
      <div className="relative mx-auto w-full max-w-6xl">
        <div className="mb-7 flex items-center gap-3 text-sm text-green-100/70">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-green-200">
            <Building2 size={18} />
          </span>
          Recruiter workspace
        </div>

        {!company && (
          <section className="grid overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/25 md:grid-cols-[0.8fr_1.2fr]">
            <div className="flex min-h-64 flex-col justify-between bg-gradient-to-br from-green-800 via-green-900 to-[#10251b] p-7 text-white sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-green-200">
                <Building2 size={23} />
              </span>
              <div className="mt-12">
                <p className="mb-2 text-sm font-medium text-green-200">
                  A good place to start
                </p>
                <h1 className="text-2xl font-semibold sm:text-3xl">
                  Build your company profile.
                </h1>
              </div>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-12">
              <p className="mb-2 text-xs font-semibold uppercase text-green-700">
                Company setup
              </p>
              <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                Register your company first
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">
                Add your company details to unlock job posting and candidate
                management tools.
              </p>
              <Link
                to="/recruiter/create-company"
                className="mt-7 inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20"
              >
                Create company <ArrowRight size={17} />
              </Link>
            </div>
          </section>
        )}

        {company && company.status === "pending" && (
          <section className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/25">
            <div className="h-1.5 bg-amber-400" />
            <div className="flex flex-col gap-6 p-7 sm:flex-row sm:items-start sm:p-10">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200">
                <Clock3 size={23} />
              </span>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase text-amber-700">
                  Verification in progress
                </p>
                <h1 className="text-2xl font-semibold text-slate-900">
                  Your company is under review
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  <strong className="font-semibold text-slate-800">
                    {company.name}
                  </strong>{" "}
                  is waiting for admin approval. You can return here once the
                  review is complete.
                </p>
              </div>
            </div>
          </section>
        )}

        {company && company.status === "rejected" && (
          <section className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/25">
            <div className="h-1.5 bg-rose-500" />
            <div className="flex flex-col gap-6 p-7 sm:flex-row sm:items-start sm:p-10">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 ring-1 ring-rose-200">
                <CircleX size={23} />
              </span>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase text-rose-700">
                  Action needed
                </p>
                <h1 className="text-2xl font-semibold text-slate-900">
                  Company review needs an update
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  <strong className="font-semibold text-slate-800">
                    {company.name}
                  </strong>{" "}
                  was not approved. Update your company details and resubmit
                  them for review.
                </p>
                <Link
                  to="/recruiter/create-company"
                  className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-rose-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-800 focus:outline-none focus:ring-4 focus:ring-rose-700/20"
                >
                  Update company <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </section>
        )}

        {company && company.status === "approved" && (
          <>
            <section className="mb-8 flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-white p-7 shadow-2xl shadow-black/25 sm:flex-row sm:items-end sm:justify-between sm:p-10">
              <div>
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800 ring-1 ring-green-200">
                  <ShieldCheck size={14} /> Company approved
                </div>
                <p className="mb-1 text-sm text-slate-500">
                  Recruiter dashboard
                </p>
                <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
                  Welcome, {company.name}
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Manage your job postings and connect with qualified
                  candidates.
                </p>
              </div>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800 ring-1 ring-green-100">
                <CircleCheck size={27} />
              </div>
            </section>

            <div className="mb-4 flex items-center justify-between text-white">
              <h2 className="text-lg font-semibold">Your workspace</h2>
              <span className="text-xs text-green-100/60">Quick actions</span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <Link
                to="/recruiter/create-job"
                className="group flex min-h-52 flex-col rounded-xl border border-white/10 bg-white p-6 text-slate-900 shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:border-green-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-300/30"
              >
                <span className="mb-7 flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-800 ring-1 ring-green-100">
                  <Plus size={21} />
                </span>
                <div className="mt-auto flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">Post a new job</h3>
                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      Create and publish a listing.
                    </p>
                  </div>
                  <ArrowUpRight
                    size={19}
                    className="shrink-0 text-slate-400 transition group-hover:text-green-800"
                  />
                </div>
              </Link>

              <Link
                to="/recruiter/jobs"
                className="group flex min-h-52 flex-col rounded-xl border border-white/10 bg-white p-6 text-slate-900 shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:border-green-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-300/30"
              >
                <span className="mb-7 flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-700 ring-1 ring-slate-200">
                  <Briefcase size={20} />
                </span>
                <div className="mt-auto flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">Manage jobs</h3>
                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      Edit or close your listings.
                    </p>
                  </div>
                  <ArrowUpRight
                    size={19}
                    className="shrink-0 text-slate-400 transition group-hover:text-green-800"
                  />
                </div>
              </Link>

              <Link
                to="/recruiter/applications"
                className="group flex min-h-52 flex-col rounded-xl border border-white/10 bg-white p-6 text-slate-900 shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:border-green-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-300/30"
              >
                <span className="mb-7 flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-amber-800 ring-1 ring-amber-100">
                  <Users size={20} />
                </span>
                <div className="mt-auto flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">View applications</h3>
                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      Review candidate applications.
                    </p>
                  </div>
                  <ArrowUpRight
                    size={19}
                    className="shrink-0 text-slate-400 transition group-hover:text-green-800"
                  />
                </div>
              </Link>
            </div>
          </>
        )}

        {company &&
          !["pending", "rejected", "approved"].includes(company.status) && (
            <section className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white p-7 shadow-2xl shadow-black/25 sm:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-800">
                  <FileText size={21} />
                </span>
                <div>
                  <h1 className="text-xl font-semibold text-slate-900">
                    Company status unavailable
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    We couldn&apos;t determine the review status for{" "}
                    {company.name}. Please refresh your workspace or contact
                    support.
                  </p>
                </div>
              </div>
            </section>
          )}
      </div>
    </main>
  );
}
