import { useEffect, useState } from "react";
import {
  Building2,
  Plus,
  RefreshCw,
  ShieldCheck,
  Tag,
  Trash2,
  UserRound,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const unwrap = (response, keys = []) => {
  const data = response?.data;
  if (Array.isArray(data)) return data;
  for (const key of keys) {
    if (data?.[key]) return data[key];
  }
  if (data?.data && typeof data.data === "object") return data.data;
  if (Array.isArray(data?.data)) return data.data;
  return data && typeof data === "object" ? data : null;
};

export default function AdminDashboard() {
  const [account, setAccount] = useState(null);
  const [categories, setCategories] = useState([]);
  const [recruiters, setRecruiters] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [users, setUsers] = useState([]);
  const [deletingUserId, setDeletingUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadDashboard = async (refresh = false) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);
    setError("");

    const results = await Promise.allSettled([
      api.get("/me"),
      api.get("/categories"),
      api.get("/admin/companies"),
      api.get("/admin/users"),
    ]);

    const [accountResult, categoriesResult, companiesResult, usersResult] =
      results;

    if (accountResult.status === "fulfilled") {
      setAccount(unwrap(accountResult.value, ["user"]));
    }

    if (categoriesResult.status === "fulfilled") {
      const value = unwrap(categoriesResult.value, ["categories"]);
      setCategories(Array.isArray(value) ? value : []);
    }

    if (companiesResult.status === "fulfilled") {
      const value = unwrap(companiesResult.value, ["companies"]);
      const companyList = Array.isArray(value)
        ? value
        : value && typeof value === "object"
          ? [value]
          : [];

      setCompanies(companyList);

      const recruiterList = companyList
        .map((company) => company.user || company.recruiter || company.owner)
        .filter(Boolean);

      setRecruiters(recruiterList);
    } else {
      setCompanies([]);
      setRecruiters([]);
    }

    if (usersResult.status === "fulfilled") {
      const value = unwrap(usersResult.value, ["users"]);
      setUsers(Array.isArray(value) ? value : value ? [value] : []);
    } else {
      setUsers([]);
    }

    if (results.every((result) => result.status === "rejected")) {
      setError("Unable to load dashboard data from the available API routes.");
    }

    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const deleteUser = async (user) => {
    const label = user.name || user.email || "this user";
    if (!window.confirm(`Delete ${label}?`)) return;

    try {
      setDeletingUserId(user.id);
      setError("");
      await api.delete(`/admin/users/${user.id}`);
      setUsers((current) => current.filter((item) => item.id !== user.id));
    } catch (deleteError) {
      setError(
        deleteError.response?.data?.message ||
          "Unable to delete the selected user.",
      );
    } finally {
      setDeletingUserId(null);
    }
  };

  const stats = [
    {
      label: "Account",
      value: account?.name || account?.email || "Connected",
      icon: UserRound,
      style: "bg-blue-50 text-blue-700 ring-blue-100",
    },
    {
      label: "Access level",
      value: account?.role || "Admin",
      icon: ShieldCheck,
      style: "bg-amber-50 text-amber-700 ring-amber-100",
    },
    {
      label: "Users",
      value: users.length,
      icon: UserRound,
      style: "bg-blue-50 text-blue-700 ring-blue-100",
    },
    {
      label: "Recruiters",
      value: recruiters.length,
      icon: UsersRound,
      style: "bg-green-50 text-green-700 ring-green-100",
    },
    {
      label: "Companies",
      value: companies.length,
      icon: Building2,
      style: "bg-amber-50 text-amber-700 ring-amber-100",
    },
  ];

  if (loading) {
    return (
      <main className="flex min-h-[calc(100vh-56px)] items-center justify-center bg-gradient-to-br from-green-950 via-green-900 to-black text-white">
        <div
          className="flex items-center gap-3 text-sm text-green-100/80"
          role="status"
        >
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-green-200/30 border-t-green-300" />
          Loading admin dashboard...
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-black px-4 py-10 text-white sm:px-6 lg:py-14">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#86efac_0.7px,transparent_0.7px)] [background-size:22px_22px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-green-200">
              <ShieldCheck size={22} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-green-300">
                Administration
              </p>
              <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">
                Admin dashboard
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={() => loadDashboard(true)}
            disabled={refreshing}
            className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-lg border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/15 disabled:opacity-60"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-rose-300/30 bg-rose-950/50 px-4 py-3 text-sm text-rose-100"
          >
            {error}
          </div>
        )}

        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map(({ label, value, icon: Icon, style }) => (
            <article
              key={label}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white p-5 text-slate-900 shadow-xl shadow-black/15"
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ${style}`}
              >
                <Icon size={21} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-2xl font-bold">{value}</p>
                <p className="mt-0.5 text-sm text-slate-500">{label}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="overflow-hidden rounded-2xl border border-white/10 bg-white text-slate-900 shadow-2xl shadow-black/20">
            <div className="border-b border-slate-200 px-5 py-5 sm:px-7">
              <p className="text-xs font-semibold uppercase text-green-700">
                Administration
              </p>
              <h2 className="mt-1 text-lg font-semibold">Manage users</h2>
            </div>

            {users.length === 0 ? (
              <p className="px-5 py-10 text-center text-sm text-slate-500">
                No users returned by <code>/admin/users</code>.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {users.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-3 px-5 py-4 sm:px-7"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 ring-1 ring-blue-100">
                      <UserRound size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">
                        {user.name || "Unnamed user"}
                      </p>
                      <p className="truncate text-sm text-slate-500">
                        {user.email || "Email unavailable"}
                      </p>
                      <p className="mt-1 text-xs font-medium capitalize text-slate-400">
                        {user.role || "Member"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteUser(user)}
                      disabled={deletingUserId === user.id}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-200 text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                      aria-label={`Delete ${user.name || user.email || "user"}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </article>

          <article className="overflow-hidden rounded-2xl border border-white/10 bg-white text-slate-900 shadow-2xl shadow-black/20">
            <div className="border-b border-slate-200 px-5 py-5 sm:px-7">
              <p className="text-xs font-semibold uppercase text-green-700">
                Directory
              </p>
              <h2 className="mt-1 text-lg font-semibold">
                Recruiters & companies
              </h2>
            </div>
            {recruiters.length === 0 && companies.length === 0 ? (
              <p className="px-5 py-10 text-center text-sm leading-6 text-slate-500">
                No companies or recruiter accounts were returned by{" "}
                <code>/admin/companies</code>.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {recruiters.map((recruiter) => {
                  const recruiterCompany =
                    recruiter.company ||
                    companies.find(
                      (company) =>
                        company.user_id === recruiter.id ||
                        company.recruiter_id === recruiter.id,
                    );

                  return (
                    <div
                      key={recruiter.id || recruiter.email}
                      className="flex items-start gap-3 px-5 py-4 sm:px-7"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700 ring-1 ring-green-100">
                        <UsersRound size={17} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">
                          {recruiter.name || recruiter.email || "Recruiter"}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {recruiterCompany?.name ||
                            recruiter.company_name ||
                            "Company not registered"}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {recruiters.length === 0 &&
                  companies.map((company) => (
                    <div
                      key={company.id || company.name}
                      className="flex items-start gap-3 px-5 py-4 sm:px-7"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-100">
                        <Building2 size={17} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">
                          {company.name || "Company"}
                        </p>
                        <p className="mt-1 text-sm capitalize text-slate-500">
                          {company.verification_status ||
                            company.status ||
                            "pending"}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </article>
        </section>

        <section className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white text-slate-900 shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-100">
                <Tag size={18} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase text-green-700">
                  Directory
                </p>
                <h2 className="mt-1 text-lg font-semibold">Job categories</h2>
              </div>
            </div>
            <Link
              to="/admin/categories/new"
              className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-lg bg-green-700 px-4 text-sm font-semibold text-white transition hover:bg-green-800 sm:self-auto"
            >
              <Plus size={16} /> Add category
            </Link>
          </div>
          {categories.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-slate-500 sm:px-7">
              No categories are available yet.
            </p>
          ) : (
            <ul className="grid gap-px bg-slate-100 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <li
                  key={category.id || category.name || index}
                  className="flex min-h-16 items-center gap-3 bg-white px-5 py-4 sm:px-7"
                >
                  <Tag size={16} className="shrink-0 text-green-700" />
                  <span className="font-medium">
                    {category.name ||
                      category.category_name ||
                      "Unnamed category"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
