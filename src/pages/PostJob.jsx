import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  DollarSign,
  Layers3,
  MapPin,
  Send,
} from "lucide-react";
import api from "../api/axios";

const PostJob = () => {
  const initialFormData = {
    title: "",
    description: "",
    responsibilities: "",
    requirements: "",
    application_instructions: "",
    location: "",
    type: "",
    salary: "",
    category_id: "",
    status: "open",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");

        const categoryData = Array.isArray(res.data) ? res.data : res.data.data;

        setCategories(Array.isArray(categoryData) ? categoryData : []);
      } catch (error) {
        console.error("Category loading error:", error.response?.data || error);
        alert("Failed to load categories.");
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.category_id) {
      alert("Please select a job category.");
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        responsibilities: formData.responsibilities.trim() || null,
        requirements: formData.requirements.trim() || null,
        application_instructions:
          formData.application_instructions.trim() || null,
        location: formData.location.trim(),
        type: formData.type,
        salary: formData.salary.trim() || null,
        category_id: Number(formData.category_id),
        category: Number(formData.category_id),
        status: formData.status,
      };

      const res = await api.post("/jobs", payload);

      console.log("Job created:", res.data);

      alert("Job posted successfully!");

      setFormData(initialFormData);
    } catch (error) {
      console.error(
        "Error posting job:",
        error.response?.data || error.message,
      );

      const errors = error.response?.data?.errors;

      if (errors) {
        const messages = Object.values(errors).flat();
        alert(messages.join("\n"));
      } else {
        alert(error.response?.data?.message || "Error posting job.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10";

  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-8 sm:px-6 lg:py-12">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />

      <div className="relative mx-auto w-full max-w-5xl">
        <Link
          to="/recruiter/dashboard"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-green-100/80 transition hover:text-white"
        >
          <ArrowLeft size={16} /> Back to dashboard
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
                  Post a new job
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  Add the details candidates need to decide if this role is
                  right for them.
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
                  Responsibilities{" "}
                  <span className="text-slate-400">(optional)</span>
                  <textarea
                    name="responsibilities"
                    placeholder="What will the successful candidate do?"
                    rows="4"
                    value={formData.responsibilities}
                    onChange={handleChange}
                    className={`${inputClass} resize-y leading-6`}
                  />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Requirements{" "}
                  <span className="text-slate-400">(optional)</span>
                  <textarea
                    name="requirements"
                    placeholder="Skills, experience, and qualifications"
                    rows="4"
                    value={formData.requirements}
                    onChange={handleChange}
                    className={`${inputClass} resize-y leading-6`}
                  />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Application instructions{" "}
                  <span className="text-slate-400">(optional)</span>
                  <textarea
                    name="application_instructions"
                    placeholder="Tell applicants how to apply"
                    rows="4"
                    value={formData.application_instructions}
                    onChange={handleChange}
                    className={`${inputClass} resize-y leading-6`}
                  />
                </label>

                <div className="grid gap-5 sm:grid-cols-2">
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
                </div>
              </div>
            </div>

            <aside className="border-t border-slate-100 bg-slate-50/70 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-8">
              <div className="mb-6">
                <h2 className="text-base font-semibold text-slate-900">
                  Posting settings
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose how this job is listed.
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
                    <select
                      name="category_id"
                      value={formData.category_id}
                      onChange={handleChange}
                      className={`${inputClass} pl-10`}
                      required
                      disabled={loadingCategories || categories.length === 0}
                    >
                      <option value="">
                        {loadingCategories
                          ? "Loading categories..."
                          : categories.length === 0
                            ? "No categories available"
                            : "Select category"}
                      </option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Status
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="open">Open for applications</option>
                    <option value="closed">Closed</option>
                  </select>
                </label>

                <button
                  type="submit"
                  disabled={
                    submitting || loadingCategories || categories.length === 0
                  }
                  className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 text-sm font-semibold text-white shadow-lg shadow-green-900/15 transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Posting job...
                    </>
                  ) : (
                    <>
                      <Send size={17} /> Post job
                    </>
                  )}
                </button>
              </div>
            </aside>
          </form>
        </div>
      </div>
    </main>
  );
};

export default PostJob;
