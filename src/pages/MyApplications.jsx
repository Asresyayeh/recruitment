import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  FileText,
  Search,
  XCircle,
} from "lucide-react";
import api from "../api/axios";

const getTextValue = (value, fallback = "") => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (value && typeof value === "object") {
    return String(value.name || value.title || value.label || fallback);
  }

  return fallback;
};

const getCoverLetter = (application) => {
  const candidates = [
    application?.cover_letter,
    application?.coverLetter,
    application?.letter,
    application?.application?.cover_letter,
    application?.application?.coverLetter,
    application?.data?.cover_letter,
  ];

  const value = candidates.find(
    (candidate) => typeof candidate === "string" && candidate.trim(),
  );

  return value?.trim() || "No cover letter provided.";
};

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/my/applications");
        const data = response.data;

        setApplications(
          Array.isArray(data)
            ? data
            : Array.isArray(data?.data)
              ? data.data
              : Array.isArray(data?.applications)
                ? data.applications
                : [],
        );
      } catch (fetchError) {
        console.error(
          "Error fetching applications:",
          fetchError.response?.data || fetchError,
        );

        setError(
          fetchError.response?.data?.message ||
            "Failed to load your applications.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Calculate application counts
  const counts = useMemo(() => {
    const result = {
      all: applications.length,
      pending: 0,
      accepted: 0,
      rejected: 0,
    };

    applications.forEach((app) => {
      const status = getTextValue(app.status, "pending").toLowerCase();

      if (status in result && status !== "all") {
        result[status] += 1;
      }
    });

    return result;
  }, [applications]);

  // Filter applications by status
  const filteredApplications = useMemo(() => {
    if (filter === "all") {
      return applications;
    }

    return applications.filter(
      (app) => getTextValue(app.status, "pending").toLowerCase() === filter,
    );
  }, [applications, filter]);

  // Loading state
  if (loading) {
    return (
      <main className="flex min-h-[calc(100vh-56px)] items-center justify-center bg-gradient-to-br from-green-950 via-green-900 to-black text-white">
        <div className="flex items-center gap-3 text-sm text-green-100/80">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-green-200/30 border-t-green-300" />
          Loading applications...
        </div>
      </main>
    );
  }

  // Error state
  if (error) {
    return (
      <main className="min-h-[calc(100vh-56px)] bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white p-8 text-center shadow-2xl shadow-black/20">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-700 ring-1 ring-red-100">
            <XCircle size={22} />
          </span>

          <h1 className="mt-4 text-xl font-semibold text-slate-900">
            Applications unavailable
          </h1>

          <p className="mt-2 text-sm text-slate-500">{error}</p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:py-12">
      <div className="mx-auto w-full max-w-6xl">
        {/* Header */}
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-700">
              Candidate workspace
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              My applications
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Track the roles you have applied for and follow their progress.
            </p>
          </div>

          <Link
            to="/jobs/category/all"
            className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-xl bg-green-700 px-5 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-green-800"
          >
            Find more jobs <ArrowRight size={17} />
          </Link>
        </header>

        {/* Empty state */}
        {applications.length === 0 ? (
          <section className="mt-8 rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <BriefcaseBusiness size={26} />
            </span>

            <h2 className="mt-5 text-xl font-semibold text-slate-900">
              No applications yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              When you apply for a job, it will appear here with its current
              application status.
            </p>

            <Link
              to="/jobs/category/all"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 px-5 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              Browse jobs <ArrowRight size={16} />
            </Link>
          </section>
        ) : (
          <>
            {/* Application statistics and filters */}
            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {["all", "pending", "accepted", "rejected"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-xl px-4 py-4 text-left ring-1 transition ${
                    filter === item
                      ? "bg-slate-900 text-white ring-slate-900"
                      : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span className="block text-sm font-medium capitalize">
                    {item} applications
                  </span>

                  <span className="mt-1 block text-2xl font-bold">
                    {counts[item]}
                  </span>
                </button>
              ))}
            </div>

            {/* Filtered applications */}
            {filteredApplications.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
                <Search size={24} className="mx-auto text-slate-400" />

                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No {filter} applications
                </p>
              </div>
            ) : (
              <div className="mt-5 grid gap-4">
                {filteredApplications.map((app) => {
                  const status = getTextValue(
                    app.status,
                    "pending",
                  ).toLowerCase();

                  const statusStyles =
                    status === "accepted"
                      ? "bg-green-50 text-green-800 ring-green-200"
                      : status === "rejected"
                        ? "bg-red-50 text-red-700 ring-red-200"
                        : "bg-amber-50 text-amber-800 ring-amber-200";

                  const jobTitle = getTextValue(
                    app.job?.title,
                    `Job #${app.job?.id || app.job_id || "N/A"}`,
                  );

                  const resumeUrl = app.resume_url || app.resume_path;

                  const jobId = app.job_id || app.job?.id;

                  return (
                    <article
                      key={app.id}
                      className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-green-200 hover:shadow-xl hover:shadow-green-950/5 md:grid-cols-[1fr_auto]"
                    >
                      <div className="p-5 sm:p-6">
                        {/* Job information */}
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800 ring-1 ring-green-100">
                              <BriefcaseBusiness size={20} />
                            </span>

                            <div className="min-w-0">
                              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Application #{getTextValue(app.id, "N/A")}
                              </p>

                              <h2 className="mt-1 truncate text-lg font-semibold text-slate-950 group-hover:text-green-800">
                                {jobTitle}
                              </h2>
                            </div>
                          </div>

                          {/* Application status */}
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ${statusStyles}`}
                          >
                            {status}
                          </span>
                        </div>

                        {/* Cover letter */}
                        <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Cover letter
                          </p>

                          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                            {getCoverLetter(app)}
                          </p>
                        </div>
                      </div>

                      {/* Resume and job actions */}
                      <div className="flex flex-row items-center justify-end gap-2 border-t border-slate-100 p-5 md:flex-col md:justify-center md:border-l md:border-t-0 md:p-6">
                        {resumeUrl ? (
                          <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            referrerPolicy="no-referrer"
                            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-green-300 hover:bg-green-50 hover:text-green-800"
                          >
                            <FileText size={16} />
                            Resume
                          </a>
                        ) : (
                          <span className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-400">
                            <FileText size={16} />
                            No resume
                          </span>
                        )}

                        {jobId ? (
                          <Link
                            to={`/jobs/${jobId}`}
                            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-green-800"
                          >
                            View job <ArrowRight size={16} />
                          </Link>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default MyApplications;
