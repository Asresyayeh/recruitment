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
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFile = (e) => {
    setForm((prev) => ({
      ...prev,
      logo: e.target.files[0] || null,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        if (form[key]) {
          formData.append(key, form[key]);
        }
      });

      // Check the selected logo
      console.log("Selected logo:", form.logo);
      console.log("Logo name:", form.logo?.name);
      console.log("Logo type:", form.logo?.type);
      console.log("Logo size:", form.logo?.size);

      // Check FormData contents
      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const response = await api.post("/companies", formData);

      console.log("Company created:", response.data);

      alert("Company created successfully!");
      navigate("/company/verify");
    } catch (error) {
      console.error("Upload error:", error);
      console.error("Backend response:", error.response?.data);
      console.error("Logo validation:", error.response?.data?.errors?.logo);

      alert(error.response?.data?.message || "Error creating company");
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-10 sm:px-6 lg:py-14">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />
      <div className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/25 md:grid-cols-[0.82fr_1.18fr]">
        <aside className="flex flex-col justify-between bg-gradient-to-br from-green-800 via-green-900 to-[#10251b] p-7 text-white sm:p-10 lg:p-12">
          <div>
            <div className="mb-12 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-green-200">
              <Building2 size={24} strokeWidth={1.8} />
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
              <li className="flex items-center gap-3 text-sm text-white">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-400/20 text-xs font-semibold text-green-200">
                  1
                </span>
                Add your company details
              </li>
              <li className="flex items-center gap-3 text-sm text-green-50/65">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs font-semibold">
                  2
                </span>
                Verify your company
              </li>
              <li className="flex items-center gap-3 text-sm text-green-50/65">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs font-semibold">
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
              <CheckCircle2 size={17} /> Company profile
            </div>
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
              Create your company
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Add a few details to get your recruiter profile started.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="company-name"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Company name <span className="text-green-700">*</span>
              </label>
              <input
                id="company-name"
                name="name"
                value={form.name}
                placeholder="e.g. Acme Studio"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-green-700 focus:ring-4 focus:ring-green-700/10"
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label
                htmlFor="company-description"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                About the company <span className="text-green-700">*</span>
              </label>
              <textarea
                id="company-description"
                name="description"
                value={form.description}
                placeholder="Share what your company does and what makes it a great place to work."
                rows={4}
                className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-green-700 focus:ring-4 focus:ring-green-700/10"
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="company-website"
                  className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
                >
                  <Globe2 size={15} className="text-slate-400" /> Website
                </label>
                <input
                  id="company-website"
                  name="website"
                  value={form.website}
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-green-700 focus:ring-4 focus:ring-green-700/10"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label
                  htmlFor="company-domain"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Company domain
                </label>
                <input
                  id="company-domain"
                  name="company_domain"
                  value={form.company_domain}
                  placeholder="example.com"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-green-700 focus:ring-4 focus:ring-green-700/10"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="company-address"
                className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
              >
                <MapPin size={15} className="text-slate-400" /> Company address{" "}
                <span className="text-green-700">*</span>
              </label>
              <input
                id="company-address"
                name="address"
                value={form.address}
                placeholder="City, country"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-green-700 focus:ring-4 focus:ring-green-700/10"
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label
                htmlFor="company-logo"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Company logo{" "}
                <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <label
                htmlFor="company-logo"
                className="group flex min-h-16 cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3 transition hover:border-green-700 hover:bg-green-50/50"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-green-800 shadow-sm ring-1 ring-slate-200">
                  <UploadCloud size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-slate-700 group-hover:text-green-800">
                    {form.logo?.name || "Choose a logo file"}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    PNG, JPG or SVG
                  </span>
                </span>
                <ArrowRight
                  size={16}
                  className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-green-700"
                />
                <input
                  id="company-logo"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleFile}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20 disabled:cursor-not-allowed disabled:bg-slate-400"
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
