import { useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  DollarSign,
  Layers3,
  MapPin,
  Save,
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

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const jobData = location.state?.job;

  const [formData, setFormData] = useState({
    title: getTextValue(jobData?.title),
    description: getTextValue(jobData?.description),
    location: getTextValue(jobData?.location),
    type: getTextValue(jobData?.type),
    salary: getTextValue(jobData?.salary),
    category: getTextValue(jobData?.category_name || jobData?.category),
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSubmitting(true);
      await api.put(`/jobs/${id}`, formData);
      alert("Job updated successfully!");
      navigate("/recruiter-jobs");
    } catch (submitError) {
      console.error(submitError.response?.data);
      setError(
        submitError.response?.data?.message ||
          "We couldn't update this job. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10";

  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-8 sm:px-6 lg:py-12">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />

      <div className="relative mx-auto w-full max-w-5xl">
        <Link
          to="/recruiter-jobs"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-green-100/80 transition hover:text-white"
        >
          <ArrowLeft size={16} /> Back to my jobs
        </Link>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/30">
          <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-6 sm:px-8 lg:px-10">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800 ring-1 ring-green-200">
                <BriefcaseBusiness size={23} />
              </span>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-green-700">
                  Recruiter workspace
                </p>
                <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
                  Edit job
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  Update the role details and keep your listing accurate.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid lg:grid-cols-[1fr_280px]"
          >
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="mb-7">
                <h2 className="text-base font-semibold text-slate-900">
                  Job details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Describe the position clearly and accurately.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {error}
                </div>
              )}

              <div className="space-y-5">
                <label className="block text-sm font-medium text-slate-700">
                  Job title <span className="text-rose-500">*</span>
                  <input
                    type="text"
                    name="title"
                    placeholder="e.g. Senior Frontend Developer"
                    value={formData.title}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Job description <span className="text-rose-500">*</span>
                  <textarea
                    name="description"
                    placeholder="Responsibilities, requirements, and what makes this role exciting..."
                    rows="7"
                    value={formData.description}
                    onChange={handleChange}
                    className={`${inputClass} resize-y leading-6`}
                    required
                  />
                  <span className="mt-1.5 block text-right text-xs text-slate-400">
                    {formData.description.length} characters
                  </span>
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Location <span className="text-rose-500">*</span>
                  <div className="relative">
                    <MapPin
                      className="pointer-events-none absolute left-3.5 top-[21px] text-slate-400"
                      size={17}
                    />
                    <input
                      type="text"
                      name="location"
                      placeholder="City or remote"
                      value={formData.location}
                      onChange={handleChange}
                      className={`${inputClass} pl-10`}
                      required
                    />
                  </div>
                </label>
              </div>
            </div>

            <aside className="border-t border-slate-100 bg-slate-50/70 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-8">
              <div className="mb-6">
                <h2 className="text-base font-semibold text-slate-900">
                  Listing details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review the job classification.
                </p>
              </div>

              <div className="space-y-5">
                <label className="block text-sm font-medium text-slate-700">
                  Job type <span className="text-rose-500">*</span>
                  <div className="relative">
                    <Building2
                      className="pointer-events-none absolute left-3.5 top-[21px] text-slate-400"
                      size={17}
                    />
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className={`${inputClass} pl-10`}
                      required
                    >
                      <option value="">Select job type</option>
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Internship">Internship</option>
                      <option value="Remote">Remote</option>
                    </select>
                  </div>
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Category <span className="text-rose-500">*</span>
                  <div className="relative">
                    <Layers3
                      className="pointer-events-none absolute left-3.5 top-[21px] text-slate-400"
                      size={17}
                    />
                    <input
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      placeholder="Job category"
                      className={`${inputClass} pl-10`}
                      required
                    />
                  </div>
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Salary <span className="text-slate-400">(optional)</span>
                  <div className="relative">
                    <DollarSign
                      className="pointer-events-none absolute left-3.5 top-[21px] text-slate-400"
                      size={17}
                    />
                    <input
                      type="text"
                      name="salary"
                      placeholder="e.g. $80k–$100k"
                      value={formData.salary}
                      onChange={handleChange}
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </label>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link
                    to="/recruiter-jobs"
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 px-4 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Saving
                      </>
                    ) : (
                      <>
                        <Save size={16} /> Save
                      </>
                    )}
                  </button>
                </div>
              </div>
            </aside>
          </form>
        </div>
      </div>
    </main>
  );
};

export default EditJob;
