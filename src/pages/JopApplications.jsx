import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  FileText,
  Mail,
  UserRound,
  X,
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

// Build the correct resume URL
const getResumeUrl = (resumePath) => {
  if (!resumePath) return "";

  const path = getTextValue(resumePath).trim();

  if (!path) return "";

  // Cloudinary or another external URL
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  // Laravel local storage URL
  const apiUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

  const backendUrl = apiUrl.replace(/\/api\/?$/, "").replace(/\/$/, "");

  const cleanPath = path.replace(/^\/?(storage\/)?/, "");

  return `${backendUrl}/storage/${cleanPath}`;
};

const JobApplications = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await api.get(`/jobs/${id}/applications`);
        const data = res.data;

        setApplications(
          Array.isArray(data)
            ? data
            : Array.isArray(data.data)
              ? data.data
              : [],
        );
      } catch (error) {
        console.error(
          "Fetch applications error:",
          error.response?.data || error,
        );

        if (error.response?.status === 401) {
          setError("Please log in to view applications.");
        } else if (error.response?.status === 403) {
          setError("You are not authorized to view applications for this job.");
        } else {
          setError("Failed to load applications. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchApplications();
    }
  }, [id]);

  const updateStatus = async (appId, status) => {
    try {
      await api.put(`/applications/${appId}/status`, { status });

      setApplications((prev) =>
        prev.map((app) => (app.id === appId ? { ...app, status } : app)),
      );

      alert(`Application has been ${status}!`);
    } catch (error) {
      console.error("Update status error:", error.response?.data || error);

      alert(
        error.response?.data?.message || "Failed to update application status.",
      );
    }
  };

  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-8 sm:px-6 lg:py-12">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />

      <div className="relative mx-auto w-full max-w-6xl">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-green-100/80 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to jobs
        </button>

        {/* Header */}
        <header className="mb-6 flex items-start gap-4 rounded-2xl border border-white/10 bg-white p-6 shadow-2xl shadow-black/20 sm:p-8">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800 ring-1 ring-green-100">
            <BriefcaseBusiness size={23} />
          </span>

          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-green-700">
              Candidate management
            </p>

            <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
              Job applications
            </h1>

            {!loading && !error && (
              <p className="mt-1 text-sm text-slate-500">
                {applications.length}{" "}
                {applications.length === 1 ? "application" : "applications"}{" "}
                received
              </p>
            )}
          </div>
        </header>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-72 items-center justify-center rounded-2xl border border-white/10 bg-white text-slate-600 shadow-xl">
            <div className="flex items-center gap-3 text-sm">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-green-700/20 border-t-green-700" />
              Loading applications...
            </div>
          </div>
        ) : error ? (
          /* Error */
          <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-xl">
            <p className="font-semibold text-red-700">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Try again
            </button>
          </div>
        ) : applications.length === 0 ? (
          /* No Applications */
          <section className="rounded-2xl border border-white/10 bg-white px-6 py-16 text-center shadow-2xl shadow-black/20">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <UserRound size={26} />
            </span>

            <h2 className="mt-5 text-xl font-semibold text-slate-900">
              No applications yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Candidates who apply for this role will appear here.
            </p>
          </section>
        ) : (
          /* Applications List */
          <div className="grid gap-5 md:grid-cols-2">
            {applications.map((app) => {
              const applicantName = getTextValue(app.user?.name, "Applicant");

              const applicantEmail = getTextValue(
                app.user?.email,
                "Email unavailable",
              );

              const status = getTextValue(app.status, "pending").toLowerCase();

              const statusStyles =
                status === "accepted"
                  ? "bg-green-50 text-green-800 ring-green-200"
                  : status === "rejected"
                    ? "bg-red-50 text-red-700 ring-red-200"
                    : "bg-amber-50 text-amber-800 ring-amber-200";

              // Support both resume_path and resume_url
              const resumeUrl = getResumeUrl(app.resume_path || app.resume_url);

              return (
                <article
                  key={app.id}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white p-6 shadow-xl shadow-black/15 transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-7"
                >
                  {/* Applicant Information */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                        <UserRound size={20} />
                      </span>

                      <div className="min-w-0">
                        <h2 className="truncate text-lg font-semibold text-slate-950">
                          {applicantName}
                        </h2>

                        <p className="mt-0.5 flex items-center gap-1.5 truncate text-sm text-slate-500">
                          <Mail size={14} />
                          {applicantEmail}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ${statusStyles}`}
                    >
                      {status}
                    </span>
                  </div>

                  {/* Cover Letter */}
                  <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Cover letter
                    </p>

                    <p className="line-clamp-4 text-sm leading-6 text-slate-600">
                      {getTextValue(
                        app.cover_letter,
                        "No cover letter provided.",
                      )}
                    </p>
                  </div>

                  {/* Resume */}
                  {resumeUrl ? (
                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:text-green-900"
                    >
                      <FileText size={16} />
                      View / Download Resume
                    </a>
                  ) : (
                    <p className="mt-4 text-sm text-slate-400">
                      No resume uploaded.
                    </p>
                  )}

                  {/* Actions */}
                  <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
                    <button
                      type="button"
                      disabled={status === "accepted"}
                      onClick={() => updateStatus(app.id, "accepted")}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 px-4 text-sm font-semibold text-white transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Check size={17} />
                      Accept
                    </button>

                    <button
                      type="button"
                      disabled={status === "rejected"}
                      onClick={() => updateStatus(app.id, "rejected")}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 text-sm font-semibold text-red-700 transition hover:bg-red-600 hover:text-white focus:outline-none focus:ring-4 focus:ring-red-600/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <X size={17} />
                      Reject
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

export default JobApplications;
