import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Globe2,
  MapPin,
  Save,
  Text,
} from "lucide-react";
import api from "../api/axios";

export default function EditCompany() {
  const location = useLocation();
  const navigate = useNavigate();
  const companyData = location.state?.company;

  const [form, setForm] = useState({
    name: companyData?.name || "",
    description: companyData?.description || "",
    website: companyData?.website || "",
    address: companyData?.address || "",
    company_domain: companyData?.company_domain || "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSubmitting(true);
      await api.put("/companies", form);
      alert("Company updated successfully");
      navigate("/dashboard");
    } catch (submitError) {
      console.error("Update error", submitError);
      setError(
        submitError.response?.data?.message ||
          "We couldn't update the company. Please try again.",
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

      <div className="relative mx-auto w-full max-w-6xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-green-100/80 transition hover:text-white"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/25 md:grid-cols-[0.78fr_1.22fr]">
          <aside className="flex flex-col justify-between bg-gradient-to-br from-green-800 via-green-900 to-[#10251b] p-7 text-white sm:p-9 lg:p-12">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-green-200">
                <Building2 size={24} />
              </span>

              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-green-300">
                Company profile
              </p>
              <h1 className="mt-3 max-w-sm text-3xl font-semibold leading-tight sm:text-4xl">
                Keep your company information current.
              </h1>
              <p className="mt-5 max-w-sm text-sm leading-6 text-green-50/75">
                Accurate details help candidates understand your organization
                and build trust.
              </p>
            </div>

            <div className="mt-12 border-t border-white/15 pt-6">
              <div className="flex items-center gap-3 text-sm text-green-50/75">
                <CheckCircle2 size={18} className="text-green-300" />
                Changes are saved to your public profile
              </div>
            </div>
          </aside>

          <section className="p-6 sm:p-9 lg:p-12">
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-green-700">
                Recruiter settings
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-slate-900 sm:text-3xl">
                Edit company
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Update the details candidates see when viewing your jobs.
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

            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block text-sm font-medium text-slate-700">
                Company name <span className="text-rose-500">*</span>
                <div className="relative">
                  <Building2
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-[21px] text-slate-400"
                  />
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Company name"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </label>

              <label className="block text-sm font-medium text-slate-700">
                About the company <span className="text-rose-500">*</span>
                <div className="relative">
                  <Text
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-[21px] text-slate-400"
                  />
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Describe your company, mission, and team..."
                    className={`${inputClass} resize-y pl-10 leading-6`}
                  />
                </div>
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Website
                  <div className="relative">
                    <Globe2
                      size={17}
                      className="pointer-events-none absolute left-3.5 top-[21px] text-slate-400"
                    />
                    <input
                      name="website"
                      type="url"
                      value={form.website}
                      onChange={handleChange}
                      placeholder="https://example.com"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Company domain
                  <div className="relative">
                    <Globe2
                      size={17}
                      className="pointer-events-none absolute left-3.5 top-[21px] text-slate-400"
                    />
                    <input
                      name="company_domain"
                      value={form.company_domain}
                      onChange={handleChange}
                      placeholder="example.com"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-700">
                Address
                <div className="relative">
                  <MapPin
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-[21px] text-slate-400"
                  />
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Street, city, country"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </label>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <Link
                  to="/dashboard"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 px-5 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={17} /> Save changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
