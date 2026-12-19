import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  DollarSign,
  Eye,
  MapPin,
  Pencil,
  Plus,
  Trash2,
  Users,
  Layers3,
} from "lucide-react";

const getTextValue = (value, fallback = "") => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (value && typeof value === "object") {
    return String(value.name || value.title || value.label || fallback);
  }

  return fallback;
};

const RecruiterJobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/recruiter/jobs");
        setJobs(Array.isArray(res.data) ? res.data : res.data?.data || []);
      } catch (fetchError) {
        console.error(fetchError.response?.data);
        setError("We couldn't load your job listings.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;

    try {
      await api.delete(`/jobs/${id}`);
      alert("Job deleted");

      setJobs(jobs.filter((job) => job.id !== id));
    } catch (error) {
      console.error(error.response?.data);
      alert("Delete failed");
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-[calc(100vh-56px)] items-center justify-center bg-gradient-to-br from-green-950 via-green-900 to-black text-white">
        <div className="flex items-center gap-3 text-sm text-green-100/80">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-green-200/30 border-t-green-300" />
          Loading your listings...
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-8 text-slate-900 sm:px-6 lg:py-12">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />

      <div className="relative mx-auto w-full max-w-6xl">
        <Link
          to="/recruiter/dashboard"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-green-100/80 transition hover:text-white"
        >
          <ArrowLeft size={16} /> Back to dashboard
        </Link>

        <header className="mb-6 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white p-6 shadow-2xl shadow-black/20 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800 ring-1 ring-green-100">
              <BriefcaseBusiness size={23} />
            </span>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-green-700">
                Recruiter workspace
              </p>
              <h1 className="text-2xl font-semibold sm:text-3xl">
                My posted jobs
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {jobs.length}{" "}
                {jobs.length === 1 ? "active listing" : "job listings"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/post")}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 px-5 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20"
          >
            <Plus size={18} /> Post new job
          </button>
        </header>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-white p-10 text-center shadow-xl">
            <p className="font-semibold text-red-700">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Try again
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <section className="rounded-2xl border border-white/10 bg-white px-6 py-16 text-center shadow-2xl shadow-black/20">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <BriefcaseBusiness size={26} />
            </span>
            <h2 className="mt-5 text-xl font-semibold">No jobs posted yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Create your first listing and start receiving applications from
              qualified candidates.
            </p>
            <button
              type="button"
              onClick={() => navigate("/post")}
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 px-5 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              <Plus size={17} /> Post a job
            </button>
          </section>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {jobs.map((job) => {
              const status = getTextValue(job.status).toLowerCase();

              return (
                <article
                  key={job.id}
                  className="group flex min-h-80 flex-col rounded-2xl border border-white/10 bg-white p-6 shadow-xl shadow-black/15 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/20 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800 ring-1 ring-green-100">
                      <Layers3 size={13} />
                      {getTextValue(
                        job.category_name || job.category,
                        "General",
                      )}
                    </span>

                    {status && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold capitalize text-slate-500">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            status === "open" ? "bg-green-500" : "bg-slate-400"
                          }`}
                        />
                        {status}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-5 text-xl font-semibold leading-snug text-slate-950 transition group-hover:text-green-800">
                    {getTextValue(job.title, "Untitled job")}
                  </h2>

                  {job.company?.name && (
                    <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-500">
                      <Building2 size={15} />
                      {getTextValue(job.company.name)}
                    </p>
                  )}

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-500">
                    {getTextValue(job.description, "No description provided.")}
                  </p>

                  <div className="mt-5 grid gap-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-600 sm:grid-cols-2">
                    <p className="flex items-center gap-2">
                      <MapPin size={15} className="shrink-0 text-green-700" />
                      {getTextValue(job.location, "Location not specified")}
                    </p>
                    <p className="flex items-center gap-2">
                      <BriefcaseBusiness
                        size={15}
                        className="shrink-0 text-green-700"
                      />
                      {getTextValue(job.type, "Job type not specified")}
                    </p>
                    <p className="flex items-center gap-2 sm:col-span-2">
                      <DollarSign
                        size={15}
                        className="shrink-0 text-green-700"
                      />
                      {getTextValue(job.salary, "Salary not specified")}
                    </p>
                  </div>

                  <div className="mt-auto grid grid-cols-2 gap-2 pt-6 sm:grid-cols-4">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/jobs/${job.id}`, { state: { job } })
                      }
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 text-sm font-semibold text-green-800 transition hover:bg-green-100"
                    >
                      <Eye size={15} /> View details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/jobs/edit/${job.id}`, { state: { job } })
                      }
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-green-300 hover:bg-green-50 hover:text-green-800"
                    >
                      <Pencil size={15} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/jobs/${job.id}/applications`)}
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 text-sm font-semibold text-white transition hover:bg-green-800"
                    >
                      <Users size={15} /> Applications
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteJob(job.id)}
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 text-sm font-semibold text-red-700 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 size={15} /> Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default RecruiterJobsPage;
