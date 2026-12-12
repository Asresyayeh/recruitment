import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  FileText,
  MapPin,
  UploadCloud,
} from "lucide-react";
import api from "../api/axios";

const JobApply = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [jobLoading, setJobLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${jobId}`);
        setJob(res.data);
      } catch (fetchError) {
        console.error(fetchError);
        setError("We couldn't load this job.");
      } finally {
        setJobLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  useEffect(() => {
    api
      .get("/my/applications")
      .then((res) => {
        const applications = Array.isArray(res.data)
          ? res.data
          : res.data?.data || [];
        const applied = applications.some(
          (app) => Number(app.job_id) === Number(jobId),
        );
        setAlreadyApplied(applied);
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate("/login");
        }
        console.error(err);
      });
  }, [jobId, navigate]);

  const handleFile = (event) => {
    const file = event.target.files?.[0] || null;

    if (file) {
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(file.type)) {
        setError("Please upload a PDF or Word document.");
        event.target.value = "";
        setResume(null);
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("Resume size must not exceed 5 MB.");
        event.target.value = "";
        setResume(null);
        return;
      }
    }

    setError("");
    setResume(file);
  };

  const submitApplication = async (event) => {
    event.preventDefault();
    setError("");

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }

    const formData = new FormData();
    formData.append("job_id", job.id);
    formData.append("cover_letter", coverLetter);
    formData.append("resume_file", resume);

    setLoading(true);
    try {
      await api.post("/applications", formData);
      setAlreadyApplied(true);
      navigate("/my/applications");
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login");
        return;
      }

      console.error(err);
      setError(
        err.response?.data?.message ||
          "Failed to apply. Please check your information and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (jobLoading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-5xl animate-pulse rounded-3xl border border-slate-200 bg-white p-8 sm:p-12">
          <div className="h-8 w-2/3 rounded bg-slate-200" />
          <div className="mt-4 h-5 w-1/3 rounded bg-slate-100" />
          <div className="mt-10 h-72 rounded-2xl bg-slate-100" />
        </div>
      </main>
    );
  }

  if (!job) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-20">
        <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">Job unavailable</h1>
          <p className="mt-2 text-sm text-slate-500">
            {error || "This job could not be found."}
          </p>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700"
          >
            <ArrowLeft size={16} /> Go back
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-green-700"
        >
          <ArrowLeft size={18} /> Back to job
        </button>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
          <div className="grid lg:grid-cols-[300px_1fr]">
            <aside className="bg-gradient-to-br from-green-950 via-green-900 to-slate-950 p-7 text-white sm:p-9">
              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-200">
                Job application
              </span>

              <h1 className="mt-5 text-3xl font-bold leading-tight">
                {job.title}
              </h1>

              <div className="mt-6 space-y-3 text-sm text-green-50/75">
                <p className="flex items-center gap-2">
                  <Building2 size={17} className="text-green-300" />
                  {job.company?.name || "Company not listed"}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={17} className="text-green-300" />
                  {job.location || "Location not specified"}
                </p>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="text-xs font-bold uppercase tracking-widest text-green-200/70">
                  Application tip
                </p>
                <p className="mt-3 text-sm leading-6 text-green-50/65">
                  Keep your cover letter focused on the role and highlight
                  relevant experience.
                </p>
              </div>
            </aside>

            <section className="p-6 sm:p-9 lg:p-10">
              {alreadyApplied ? (
                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 px-6 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white">
                    <CheckCircle2 size={28} />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold text-slate-950">
                    Already applied
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                    Your application has already been submitted. You can review
                    its status from My Applications.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate("/my/applications")}
                    className="mt-6 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
                  >
                    View my applications
                  </button>
                </div>
              ) : (
                <form onSubmit={submitApplication} className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-950">
                      Submit your application
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                      Add a short introduction and attach your latest resume.
                    </p>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="cover-letter"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Cover letter{" "}
                      <span className="font-normal text-slate-400">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="cover-letter"
                      rows={7}
                      value={coverLetter}
                      onChange={(event) => setCoverLetter(event.target.value)}
                      placeholder="Introduce yourself and explain why you're a strong fit..."
                      className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Resume <span className="text-red-500">*</span>
                    </label>

                    <label
                      htmlFor="resume-file"
                      className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-5 transition hover:border-green-500 hover:bg-green-50/40"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-green-700 shadow-sm">
                        {resume ? (
                          <FileText size={21} />
                        ) : (
                          <UploadCloud size={21} />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-slate-700">
                          {resume?.name || "Choose a resume file"}
                        </span>
                        <span className="mt-1 block text-xs text-slate-500">
                          PDF or Word document · Maximum 5 MB
                        </span>
                      </span>
                      <input
                        id="resume-file"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFile}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-green-700/20 transition hover:-translate-y-0.5 hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading
                      ? "Submitting application..."
                      : "Submit application"}
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default JobApply;
