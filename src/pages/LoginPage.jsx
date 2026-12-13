import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";
import api from "../api/axios";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSubmitting(true);
      const res = await api.post("/login", form);
      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "candidate") {
        navigate("/");
        return;
      }

      if (user.role === "recruiter") {
        navigate("/recruiter/dashboard", { replace: true });
        return;
      }

      if (user.role === "admin") {
        navigate("/admin/dashboard");
        return;
      }

      setError("Unknown role, contact support.");
    } catch (err) {
      console.error(err.response?.data);

      if (err.response?.status === 422) {
        const validationErrors = err.response.data.errors;
        const firstError = Object.values(validationErrors)[0][0];
        setError(firstError);
      } else {
        setError(err.response?.data?.message || "Invalid credentials");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-[calc(100vh-56px)] items-center justify-center overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl shadow-black/30 md:grid-cols-[0.9fr_1.1fr]">
        <section className="relative hidden min-h-[610px] flex-col justify-between overflow-hidden bg-gradient-to-br from-green-800 via-green-900 to-[#10251b] p-9 text-white md:flex lg:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-white/10" />

          <Link to="/" className="relative flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-green-800 shadow-lg">
              <BriefcaseBusiness size={21} />
            </span>
            <span className="text-lg font-bold tracking-tight">RecruitPro</span>
          </Link>

          <div className="relative">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-green-200">
              Your next chapter
            </p>
            <h1 className="max-w-sm text-4xl font-bold leading-tight">
              Welcome back to your career workspace.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-green-100/70">
              Discover opportunities, manage applications, and connect with the
              right teams.
            </p>
          </div>

          <p className="relative text-xs text-green-100/50">
            Recruitment made simple.
          </p>
        </section>

        <section className="flex items-center p-6 sm:p-10 lg:p-12">
          <div className="mx-auto w-full max-w-md">
            <Link to="/" className="mb-8 flex items-center gap-3 md:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-800">
                <BriefcaseBusiness size={20} />
              </span>
              <span className="text-lg font-bold text-slate-900">
                RecruitPro
              </span>
            </Link>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-700">
                Account access
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-950">
                Sign in
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Enter your details to continue to your account.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
              <label
                className="block text-sm font-semibold text-slate-700"
                htmlFor="email"
              >
                Email address
                <div className="relative mt-2">
                  <Mail
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                  />
                </div>
              </label>

              <label
                className="block text-sm font-semibold text-slate-700"
                htmlFor="password"
              >
                Password
                <div className="relative mt-2">
                  <LockKeyhole
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-10 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </label>

              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-green-700 transition hover:text-green-900"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 text-sm font-semibold text-white shadow-lg shadow-green-900/15 transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-green-700 transition hover:text-green-900"
              >
                Create one
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
