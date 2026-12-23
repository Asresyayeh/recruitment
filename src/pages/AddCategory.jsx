import { useState } from "react";
import { ArrowLeft, Plus, Tag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function AddCategory() {
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const categoryName = name.trim();
    if (!categoryName) return;

    setSubmitting(true);
    setError("");
    try {
      await api.post("/categories", { name: categoryName });
      navigate("/admin/dashboard");
    } catch (submitError) {
      setError(
        submitError.response?.data?.message || "Unable to add this category.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-8 text-white sm:px-6 lg:py-12">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />
      <div className="relative mx-auto w-full max-w-3xl">
        <Link
          to="/admin/dashboard"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-green-100/80 transition hover:text-white"
        >
          <ArrowLeft size={16} /> Back to dashboard
        </Link>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-white text-slate-900 shadow-2xl shadow-black/30">
          <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-6 sm:px-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 ring-1 ring-amber-200">
                <Tag size={22} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-green-700">
                  Administration
                </p>
                <h1 className="mt-1 text-2xl font-semibold">Add a category</h1>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
            {error && (
              <p
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                {error}
              </p>
            )}
            <label className="block text-sm font-medium text-slate-700">
              Category name <span className="text-rose-500">*</span>
              <input
                autoFocus
                type="text"
                name="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Product Design"
                maxLength={100}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
                required
              />
            </label>
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
              <Link
                to="/admin/dashboard"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting || !name.trim()}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-green-700 px-5 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Plus size={16} />
                {submitting ? "Adding..." : "Add category"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
