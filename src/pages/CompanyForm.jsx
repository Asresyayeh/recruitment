import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  MapPin,
  UploadCloud,
} from "lucide-react";

export default function CompanyForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    website: "",
    address: "",
    company_domain: "",
    logo: null,
    status: "open",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0] || null;

    if (!file) {
      setForm((prev) => ({ ...prev, logo: null }));
      return;
    }

    const allowedTypes = ["image/png", "image/jpeg"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a valid PNG or JPG image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Logo size must not exceed 2 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setForm((prev) => ({
      ...prev,
      logo: file,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("address", form.address);
      formData.append("status", form.status);

      if (form.website) {
        formData.append("website", form.website);
      }

      if (form.company_domain) {
        formData.append("company_domain", form.company_domain);
      }

      if (form.logo) {
        formData.append("logo", form.logo);
      }

      // Do not manually set Content-Type.
      const response = await api.post("/companies", formData);

      console.log("Company created:", response.data);

      alert("Company created successfully!");
      navigate("/recruiter/dashboard", { replace: true });
    } catch (error) {
      console.error("Company creation error:", error);
      console.error("Backend response:", error.response?.data);

      const errors = error.response?.data?.errors;

      if (errors) {
        const messages = Object.values(errors).flat();
        setError(messages.join(" "));
      } else {
        setError(
          error.response?.data?.message ||
            "Unable to create company. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-10 sm:px-6 lg:py-14">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />

      <div className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/25 md:grid-cols-[0.82fr_1.18fr]">
        <aside className="flex flex-col justify-between bg-gradient-to-br from-green-800 via-green-900 to-[#10251b] p-7 text-white sm:p-10 lg:p-12">
          <div>
            <div className="mb-12 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-green-200">
              <Building2 size={24} />
            </div>

            <p className="mb-3 text-xs font-semibold uppercase text-green-300">
              Recruiter onboarding
            </p>

            <h1 className="max-w-sm text-3xl font-semibold leading-tight sm:text-4xl">
              Bring your company to RecruitPro.
            </h1>

            <p className="mt-5 max-w-sm text-sm leading-6 text-green-50/75">
              Set up your company profile so candidates can learn about your
              team and the work you do.
            </p>
          </div>

          <div className="mt-12 border-t border-white/15 pt-6">
            <p className="mb-4 text-xs font-semibold uppercase text-green-200/75">
              What happens next
            </p>

            <ol className="space-y-4">
              <li className="flex items-center gap-3 text-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-400/20 text-green-200">
                  1
                </span>
                Add your company details
              </li>

              <li className="flex items-center gap-3 text-sm text-green-50/65">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20">
                  2
                </span>
                Verify your company
              </li>

              <li className="flex items-center gap-3 text-sm text-green-50/65">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20">
                  3
                </span>
                Start posting opportunities
              </li>
            </ol>
          </div>
        </aside>

        <section className="p-6 sm:p-9 lg:p-12">
          <div className="mb-8">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-green-700">
              <CheckCircle2 size={17} />
              Company profile
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
              Create your company
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Add a few details to get your recruiter profile started.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Company name *
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Asres Tech Solution"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                About the company *
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Describe your company..."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-900"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                  <Globe2 size={15} /> Website
                </label>

                <input
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Company domain
                </label>

                <input
                  name="company_domain"
                  value={form.company_domain}
                  onChange={handleChange}
                  placeholder="example.com"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                <MapPin size={15} /> Company address *
              </label>

              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                placeholder="Addis Ababa, Ethiopia"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Company logo (optional)
              </label>

              <label
                htmlFor="company-logo"
                className="flex min-h-16 cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3 hover:border-green-700"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white text-green-800 shadow-sm">
                  <UploadCloud size={18} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-slate-700">
                    {form.logo?.name || "Choose a logo file"}
                  </span>

                  <span className="mt-0.5 block text-xs text-slate-500">
                    PNG or JPG (Maximum 2 MB)
                  </span>
                </span>

                <ArrowRight size={16} />

                <input
                  id="company-logo"
                  type="file"
                  accept="image/png,image/jpeg,.png,.jpg,.jpeg"
                  className="sr-only"
                  onChange={handleFile}
                />
              </label>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Company status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-900"
              >
                <option value="open">Open</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-3.5 text-sm font-semibold text-white hover:bg-green-800 disabled:bg-slate-400"
            >
              {loading ? "Creating company..." : "Create company"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
