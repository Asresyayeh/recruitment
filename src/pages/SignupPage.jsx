import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import api from "../api/axios";

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "candidate",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSubmitting(true);
      const res = await api.post("/register", formData);

      if (formData.role === "recruiter") {
        alert(
          "Account created! Waiting for admin approval. You cannot login yet.",
        );
        navigate("/login");
      } else {
        const { token, user } = res.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/applicant/dashboard");
      }
    } catch (err) {
      console.log(err.response?.data);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-[calc(100vh-56px)] items-center justify-center overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl shadow-black/30 md:grid-cols-[0.9fr_1.1fr]">
        <section className="relative hidden min-h-[680px] flex-col justify-between overflow-hidden bg-gradient-to-br from-green-800 via-green-900 to-[#10251b] p-9 text-white md:flex lg:p-12">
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
              Start something great
            </p>
            <h1 className="max-w-sm text-4xl font-bold leading-tight">
              Build your future or grow your team.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-green-100/70">
              Join a focused recruitment community for candidates and modern
              companies.
            </p>
          </div>

          <p className="relative text-xs text-green-100/50">
            Recruitment made simple.
          </p>
        </section>

        <section className="flex items-center p-6 sm:p-10 lg:p-12">
          <div className="mx-auto w-full max-w-md">
            <Link to="/" className="mb-6 flex items-center gap-3 md:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-800">
                <BriefcaseBusiness size={20} />
              </span>
              <span className="text-lg font-bold text-slate-900">
                RecruitPro
              </span>
            </Link>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-700">
                Create account
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-950">
                Join RecruitPro
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Choose how you would like to use your account.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-slate-700">
                  I am joining as
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={`cursor-pointer rounded-xl border p-3 transition ${formData.role === "candidate" ? "border-green-600 bg-green-50 ring-2 ring-green-600/10" : "border-slate-200 bg-white hover:border-slate-300"}`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="candidate"
                      checked={formData.role === "candidate"}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-green-700 shadow-sm ring-1 ring-slate-100">
                        <UserRound size={16} />
                      </span>
                      Candidate
                    </span>
                  </label>

                  <label
                    className={`cursor-pointer rounded-xl border p-3 transition ${formData.role === "recruiter" ? "border-green-600 bg-green-50 ring-2 ring-green-600/10" : "border-slate-200 bg-white hover:border-slate-300"}`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="recruiter"
                      checked={formData.role === "recruiter"}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-green-700 shadow-sm ring-1 ring-slate-100">
                        <Building2 size={16} />
                      </span>
                      Recruiter
                    </span>
                  </label>
                </div>
              </fieldset>

              <label
                className="block text-sm font-semibold text-slate-700"
                htmlFor="name"
              >
                Full name
                <div className="relative mt-2">
                  <UserRound
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                  />
                </div>
              </label>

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
                    value={formData.email}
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
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a strong password"
                    autoComplete="new-password"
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

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 text-sm font-semibold text-white shadow-lg shadow-green-900/15 transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-green-700 transition hover:text-green-900"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default SignupPage;
