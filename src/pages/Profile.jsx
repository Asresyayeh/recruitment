// Profile.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Pencil,
  ShieldCheck,
  UserRound,
  Save,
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

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await api.get("/me");
        const profile =
          response.data?.data?.user ||
          response.data?.data ||
          response.data?.user ||
          response.data;
        setUser(profile);
        setForm({
          name: getTextValue(profile?.name),
          email: getTextValue(profile?.email),
        });
      } catch (fetchError) {
        console.error(
          "Failed to fetch profile:",
          fetchError.response?.data || fetchError,
        );
        setError("We couldn't load your profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev);
    setSaveError("");
    setSuccessMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (event) => {
    event?.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      setSaveError("Name and email are required.");
      return;
    }

    try {
      setSaving(true);
      setSaveError("");
      setSuccessMessage("");

      const payload = { name: form.name.trim(), email: form.email.trim() };
      const response = await api.put("/me", payload);
      const updatedUser = response.data?.data?.user ||
        response.data?.data ||
        response.data?.user ||
        response.data || { ...user, ...payload };

      setUser(updatedUser);
      setForm({
        name: getTextValue(updatedUser.name),
        email: getTextValue(updatedUser.email),
      });
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setSuccessMessage("Profile updated successfully.");
      setIsEditing(false);
    } catch (saveFailure) {
      console.error(
        "Failed to save profile:",
        saveFailure.response?.data || saveFailure,
      );
      setSaveError(
        saveFailure.response?.data?.message ||
          "We couldn't save your changes. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setForm({
      name: getTextValue(user?.name),
      email: getTextValue(user?.email),
    });
    setSaveError("");
    setSuccessMessage("");
    setIsEditing(false);
  };

  if (loading) {
    return (
      <main className="flex min-h-[calc(100vh-56px)] items-center justify-center bg-gradient-to-br from-green-950 via-green-900 to-black text-white">
        <div className="flex items-center gap-3 text-sm text-green-100/80">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-green-200/30 border-t-green-300" />
          Loading profile...
        </div>
      </main>
    );
  }

  if (error || !user) {
    return (
      <main className="min-h-[calc(100vh-56px)] bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white p-8 text-center shadow-2xl shadow-black/20">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-700 ring-1 ring-red-100">
            <UserRound size={22} />
          </span>
          <h1 className="mt-4 text-xl font-semibold text-slate-900">
            Profile unavailable
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {error || "No user data was found for this account."}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  const name = getTextValue(user.name, "User");
  const email = getTextValue(user.email, "Email unavailable");
  const role = getTextValue(user.role, "Member");
  const company = user.company;
  const companyName = getTextValue(company?.name, "Company");
  const verificationStatus = getTextValue(
    company?.verification_status || company?.status,
    "Not available",
  );
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-8 sm:px-6 lg:py-12">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />

      <div className="relative mx-auto w-full max-w-5xl">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-green-100/80 transition hover:text-white"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/25">
          <div className="relative bg-gradient-to-r from-green-800 to-emerald-700 px-6 py-8 sm:px-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-xl font-bold text-white shadow-lg backdrop-blur">
                  {initials || <UserRound size={25} />}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-green-100/70">
                    Your account
                  </p>
                  <h1 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
                    {name}
                  </h1>
                  <p className="mt-1 text-sm text-green-100/75">{email}</p>
                </div>
              </div>

              <span className="w-fit rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold capitalize text-white">
                {role}
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_280px]">
            <section className="p-6 sm:p-8 lg:p-10">
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-green-700">
                  Personal details
                </p>
                <h2 className="mt-1 text-xl font-semibold text-slate-900">
                  Account information
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <UserRound size={14} /> Full name
                  </div>
                  {isEditing ? (
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:ring focus:ring-green-200"
                      placeholder="Enter your name"
                    />
                  ) : (
                    <p className="font-semibold text-slate-800">{name}</p>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Mail size={14} /> Email address
                  </div>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:ring focus:ring-green-200"
                      placeholder="Enter your email"
                    />
                  ) : (
                    <p className="break-all font-semibold text-slate-800">
                      {email}
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:col-span-2">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <ShieldCheck size={14} /> Account role
                  </div>
                  <p className="font-semibold capitalize text-slate-800">
                    {role}
                  </p>
                </div>
              </div>

              {company && (
                <section className="mt-8 border-t border-slate-100 pt-8">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-green-700">
                        Organization
                      </p>
                      <h2 className="mt-1 text-xl font-semibold text-slate-900">
                        Company information
                      </h2>
                    </div>
                    <span className="hidden rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold capitalize text-green-800 ring-1 ring-green-100 sm:inline-flex">
                      {verificationStatus}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">
                      <Building2
                        size={18}
                        className="mt-0.5 shrink-0 text-green-700"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Company name
                        </p>
                        <p className="mt-1 font-semibold text-slate-800">
                          {companyName}
                        </p>
                      </div>
                    </div>

                    {company.website && (
                      <a
                        href={getTextValue(company.website)}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-green-300 hover:bg-green-50/40"
                      >
                        <ExternalLink
                          size={18}
                          className="mt-0.5 shrink-0 text-green-700"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Website
                          </p>
                          <p className="mt-1 truncate font-semibold text-slate-800 group-hover:text-green-800">
                            {getTextValue(company.website)}
                          </p>
                        </div>
                      </a>
                    )}

                    {company.address && (
                      <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">
                        <MapPin
                          size={18}
                          className="mt-0.5 shrink-0 text-green-700"
                        />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Address
                          </p>
                          <p className="mt-1 text-sm leading-6 text-slate-700">
                            {getTextValue(company.address)}
                          </p>
                        </div>
                      </div>
                    )}

                    {company.description && (
                      <div className="rounded-xl border border-slate-200 p-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Description
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {getTextValue(company.description)}
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              )}
            </section>

            <aside className="border-t border-slate-100 bg-slate-50/70 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Account
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Profile settings
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Keep your account details and company information up to date.
              </p>

              {successMessage && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
                >
                  {successMessage}
                </div>
              )}

              {saveError && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {saveError}
                </div>
              )}

              {isEditing ? (
                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Save size={16} />
                    {saving ? "Saving..." : "Save changes"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={saving}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <X size={16} /> Cancel
                  </button>
                </div>
              ) : (
                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setForm({
                        name: getTextValue(user?.name),
                        email: getTextValue(user?.email),
                      });
                      setSaveError("");
                      setSuccessMessage("");
                      setIsEditing(true);
                    }}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 text-sm font-semibold text-green-800 transition hover:border-green-300 hover:bg-green-100"
                  >
                    <Pencil size={16} /> Edit profile
                  </button>

                  {company ? (
                    <Link
                      to="/edit-company"
                      state={{ company }}
                      className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-green-300 hover:bg-green-50 hover:text-green-800"
                    >
                      <Pencil size={16} /> Edit company
                    </Link>
                  ) : (
                    <Link
                      to="/recruiter/create-company"
                      className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 text-sm font-semibold text-white transition hover:bg-green-800"
                    >
                      <Building2 size={16} /> Create company
                    </Link>
                  )}
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;
