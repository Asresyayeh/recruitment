import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Globe2,
  MapPin,
  Pencil,
  Plus,
  Trash2,
  Users,
} from "lucide-react";

export default function Dashboard() {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadCompany = async () => {
      try {
        const res = await api.get("/companies");
        setCompany(
          res.data?.company ||
            res.data?.data ||
            (res.data?.name ? res.data : null),
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadCompany();
  }, []);

  const handleDeleteCompany = async () => {
    if (!window.confirm("Are you sure you want to delete this company?"))
      return;

    try {
      await api.delete("/recruiter/company");

      setCompany(null);

      const user = JSON.parse(localStorage.getItem("user"));
      if (user) {
        user.company = null;
        localStorage.setItem("user", JSON.stringify(user));
      }
    } catch (error) {
      console.error("Delete company error:", error);
    }
  };

  return (
    <section
      id="dashboard"
      className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-10 text-white sm:px-6 lg:py-14"
    >
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-8 flex items-center gap-3 text-sm text-green-100/70">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-green-200">
            <Building2 size={18} />
          </span>
          Recruiter workspace
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm text-green-100/80">
            <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-green-200/30 border-t-green-300" />
            Loading company profile...
          </div>
        ) : company ? (
          <>
            <section className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-white text-slate-900 shadow-2xl shadow-black/25">
              <div className="flex flex-col gap-6 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="flex min-w-0 items-center gap-4">
                  {company.logo ? (
                    <img
                      src={company.logo}
                      alt={`${company.name} logo`}
                      className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                  ) : (
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800 ring-1 ring-green-100">
                      <Building2 size={27} />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="mb-1 text-xs font-semibold uppercase text-green-700">
                      Company profile
                    </p>
                    <h1 className="truncate text-2xl font-semibold sm:text-3xl">
                      {company.name}
                    </h1>
                    <span
                      className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${company.is_verified ? "bg-green-50 text-green-800 ring-1 ring-green-200" : "bg-amber-50 text-amber-800 ring-1 ring-amber-200"}`}
                    >
                      <CheckCircle2 size={14} />
                      {company.is_verified
                        ? "Verified"
                        : "Pending verification"}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      navigate("/edit-company", { state: { company } })
                    }
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20"
                  >
                    <Pencil size={15} /> Edit profile
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteCompany}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-rose-200 px-4 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-50 focus:outline-none focus:ring-4 focus:ring-rose-700/10"
                  >
                    <Trash2 size={15} /> Delete
                  </button>
                </div>
              </div>

              <div className="grid gap-x-10 gap-y-6 p-6 sm:grid-cols-2 sm:p-8">
                <div className="sm:col-span-2">
                  <p className="mb-1 text-xs font-semibold uppercase text-slate-400">
                    About
                  </p>
                  <p className="max-w-4xl text-sm leading-6 text-slate-700">
                    {company.description || "No company description added yet."}
                  </p>
                </div>
                <div className="flex min-w-0 items-start gap-3">
                  <Globe2
                    size={17}
                    className="mt-0.5 shrink-0 text-green-700"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Website
                    </p>
                    {company.website ? (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 block truncate text-sm text-slate-700 transition hover:text-green-800"
                      >
                        {company.website}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm text-slate-500">
                        Not provided
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3">
                  <MapPin
                    size={17}
                    className="mt-0.5 shrink-0 text-green-700"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Location
                    </p>
                    <p className="mt-1 break-words text-sm text-slate-700">
                      {company.address || "Not provided"}
                    </p>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3">
                  <Building2
                    size={17}
                    className="mt-0.5 shrink-0 text-green-700"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Company domain
                    </p>
                    <p className="mt-1 break-words text-sm text-slate-700">
                      {company.company_domain || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <div className="mb-4 flex items-center justify-between text-white">
              <h2 className="text-lg font-semibold">Workspace shortcuts</h2>
              <span className="text-xs text-green-100/60">
                Manage your hiring
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Post a new job",
                  description: "Create and publish an opening.",
                  icon: Plus,
                  action: () => navigate("/post"),
                  accent: "bg-green-50 text-green-800",
                },
                {
                  title: "Manage jobs",
                  description: "Edit or close your listings.",
                  icon: BriefcaseBusiness,
                  action: () => navigate("/recruiter-jobs"),
                  accent: "bg-slate-100 text-slate-700",
                },
                {
                  title: "Review applicants",
                  description: "Choose a job to view applicants.",
                  icon: Users,
                  action: () => navigate("/recruiter-jobs"),
                  accent: "bg-amber-50 text-amber-800",
                },
                {
                  title: "Company profile",
                  description: "Update your public details.",
                  icon: Building2,
                  action: () =>
                    navigate("/edit-company", { state: { company } }),
                  accent: "bg-emerald-50 text-emerald-800",
                },
              ].map(({ title, description, icon: Icon, action, accent }) => (
                <button
                  key={title}
                  type="button"
                  onClick={action}
                  className="group flex min-h-48 flex-col rounded-xl border border-white/10 bg-white p-5 text-left text-slate-900 shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:border-green-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-300/30"
                >
                  <span
                    className={`mb-7 flex h-10 w-10 items-center justify-center rounded-lg ring-1 ring-black/5 ${accent}`}
                  >
                    <Icon size={19} />
                  </span>
                  <span className="mt-auto flex w-full items-center justify-between gap-2">
                    <span>
                      <span className="block text-sm font-semibold">
                        {title}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-slate-500">
                        {description}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-slate-400 transition group-hover:text-green-800"
                    />
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white p-8 text-slate-900 shadow-2xl shadow-black/25 sm:p-10">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-800">
              <Building2 size={23} />
            </span>
            <h1 className="text-2xl font-semibold">No company profile found</h1>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
              Create a company profile to start posting roles and managing
              candidates.
            </p>
            <button
              type="button"
              onClick={() => navigate("/recruiter/create-company")}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20"
            >
              Create company <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
