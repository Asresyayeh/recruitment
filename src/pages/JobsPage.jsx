import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  BriefcaseBusiness,
  Building2,
  MapPin,
  Search,
  SlidersHorizontal,
  Wallet,
  ArrowRight,
  Clock3,
  X,
} from "lucide-react";
import api from "../api/axios";

const getTextValue = (value, fallback = "") => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (value && typeof value === "object") {
    return String(value.name || value.title || value.label || "");
  }

  return fallback;
};

export default function JobsPage() {
  const navigate = useNavigate();
  const { category } = useParams();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");
        const url = category ? `/jobs/category/${category}` : "/jobs";
        const res = await api.get(url);
        setJobs(Array.isArray(res.data) ? res.data : res.data?.data || []);
      } catch (fetchError) {
        console.error("Error fetching jobs:", fetchError);
        setError("We couldn't load the available jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [category]);

  const jobTypes = useMemo(() => {
    const types = [
      ...new Set(jobs.map((job) => getTextValue(job.type)).filter(Boolean)),
    ];
    return ["All", ...types];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesSearch =
        !query ||
        getTextValue(job.title).toLowerCase().includes(query) ||
        getTextValue(job.company?.name).toLowerCase().includes(query) ||
        getTextValue(job.location).toLowerCase().includes(query) ||
        getTextValue(job.category_name || job.category?.name)
          .toLowerCase()
          .includes(query);

      const matchesType =
        jobType === "All" || getTextValue(job.type) === jobType;
      return matchesSearch && matchesType;
    });
  }, [jobs, search, jobType]);

  const sortedJobs = useMemo(() => {
    const jobsToSort = [...filteredJobs];

    if (sortBy === "newest") {
      jobsToSort.sort(
        (a, b) =>
          new Date(b.created_at || b.createdAt || 0) -
          new Date(a.created_at || a.createdAt || 0),
      );
    } else if (sortBy === "oldest") {
      jobsToSort.sort(
        (a, b) =>
          new Date(a.created_at || a.createdAt || 0) -
          new Date(b.created_at || b.createdAt || 0),
      );
    } else if (sortBy === "highestSalary") {
      jobsToSort.sort((a, b) => {
        const salaryA =
          Number(getTextValue(a.salary, "0").replace(/[^0-9.]/g, "")) || 0;
        const salaryB =
          Number(getTextValue(b.salary, "0").replace(/[^0-9.]/g, "")) || 0;
        return salaryB - salaryA;
      });
    } else if (sortBy === "lowestSalary") {
      jobsToSort.sort((a, b) => {
        const salaryA =
          Number(getTextValue(a.salary, "0").replace(/[^0-9.]/g, "")) || 0;
        const salaryB =
          Number(getTextValue(b.salary, "0").replace(/[^0-9.]/g, "")) || 0;
        return salaryA - salaryB;
      });
    }

    return jobsToSort;
  }, [filteredJobs, sortBy]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-72 animate-pulse rounded-3xl border border-slate-200 bg-white p-6"
              >
                <div className="h-5 w-20 rounded bg-slate-200" />
                <div className="mt-6 h-7 w-3/4 rounded bg-slate-200" />
                <div className="mt-4 h-20 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-slate-950 px-4 py-14 text-white sm:px-6 lg:py-20">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.8px,transparent_0.8px)] [background-size:22px_22px]" />

        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-300">
            Explore opportunities
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            {category ? `Jobs in ${category}` : "Find work that matters"}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-green-50/70 sm:text-base">
            Discover roles from great companies and take the next step in your
            career.
          </p>

          <div className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-md lg:grid-cols-[1fr_auto_auto]">
            <label className="flex items-center gap-3 rounded-xl bg-white px-4 text-slate-900">
              <Search size={19} className="shrink-0 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search title, company, location..."
                className="min-w-0 flex-1 py-3.5 text-sm outline-none"
              />
            </label>

            <label className="flex items-center gap-2 rounded-xl bg-white/10 px-4 text-white">
              <SlidersHorizontal size={17} className="text-green-300" />
              <select
                value={jobType}
                onChange={(event) => setJobType(event.target.value)}
                className="w-full bg-transparent py-3.5 text-sm font-semibold outline-none sm:w-40"
              >
                {jobTypes.map((type) => (
                  <option key={type} value={type} className="text-slate-900">
                    {type === "All" ? "All job types" : type}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 rounded-xl bg-white/10 px-4 text-white">
              <Clock3 size={17} className="text-green-300" />
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full bg-transparent py-3.5 text-sm font-semibold outline-none sm:w-40"
              >
                <option value="newest" className="text-slate-900">
                  Newest
                </option>
                <option value="oldest" className="text-slate-900">
                  Oldest
                </option>
                <option value="highestSalary" className="text-slate-900">
                  Highest Salary
                </option>
                <option value="lowestSalary" className="text-slate-900">
                  Lowest Salary
                </option>
              </select>
            </label>

            {(search || jobType !== "All" || sortBy !== "newest") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setJobType("All");
                  setSortBy("newest");
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-slate-900 lg:min-w-28"
              >
                <X size={16} /> Clear
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-green-700">
              Available positions
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-950">
              {sortedJobs.length} {sortedJobs.length === 1 ? "job" : "jobs"}{" "}
              found
            </h2>
          </div>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="font-semibold text-red-700">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white"
            >
              Try again
            </button>
          </div>
        ) : sortedJobs.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <BriefcaseBusiness size={26} />
            </div>
            <h3 className="mt-5 text-xl font-bold">No matching jobs</h3>
            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or job type filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sortedJobs.map((job) => (
              <article
                key={job.id}
                className="group relative flex min-h-72 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-xl hover:shadow-green-950/5"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-green-500 to-emerald-300 transition-transform duration-300 group-hover:scale-x-100" />
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                    {getTextValue(
                      job.category_name || job.category?.name,
                      "General",
                    )}
                  </span>
                  {job.status && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold capitalize text-slate-500">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          getTextValue(job.status).toLowerCase() === "open"
                            ? "bg-green-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {getTextValue(job.status)}
                    </span>
                  )}
                </div>

                <h2 className="mt-5 text-xl font-bold leading-snug text-slate-950 group-hover:text-green-700">
                  {getTextValue(job.title, "Untitled job")}
                </h2>

                {job.company?.name && (
                  <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500">
                    <Building2 size={15} /> {getTextValue(job.company.name)}
                  </p>
                )}

                <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-500">
                  {getTextValue(job.description, "No description provided.")}
                </p>

                <div className="mt-auto space-y-2 pt-5 text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <MapPin size={16} className="text-green-700" />{" "}
                    {getTextValue(job.location, "Location not specified")}
                  </p>
                  <p className="flex items-center gap-2">
                    <BriefcaseBusiness size={16} className="text-green-700" />{" "}
                    {getTextValue(job.type, "Job type not specified")}
                  </p>
                  {job.salary && (
                    <p className="flex items-center gap-2">
                      <Wallet size={16} className="text-green-700" />{" "}
                      {getTextValue(job.salary)}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate(`/jobs/${job.id}`, { state: { job } })
                  }
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition group-hover:bg-green-700"
                >
                  View job <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
