import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  LayoutGrid,
  Plus,
  UsersRound,
} from "lucide-react";

const JobsSection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");
        const categoryData = Array.isArray(res.data)
          ? res.data
          : res.data?.data || [];
        setCategories(categoryData);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <>
      <section
        id="jobs"
        className="relative overflow-hidden bg-slate-50 px-4 py-16 text-slate-900 sm:px-6 lg:py-24"
      >
        <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-200/50 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 translate-x-1/3 translate-y-1/3 rounded-full bg-emerald-100 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-green-700">
              <LayoutGrid size={14} /> Browse opportunities
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Explore job categories
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-500">
              Find a role that matches your skills, interests, and next career
              goal.
            </p>
          </div>

          {loading ? (
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-64 animate-pulse rounded-3xl border border-slate-200 bg-white p-7"
                >
                  <div className="h-12 w-12 rounded-2xl bg-slate-100" />
                  <div className="mt-7 h-6 w-1/2 rounded bg-slate-200" />
                  <div className="mt-4 h-12 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
              <BriefcaseBusiness className="mx-auto text-slate-300" size={38} />
              <h3 className="mt-4 text-xl font-bold">
                No categories available
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                New opportunities will appear here soon.
              </p>
            </div>
          ) : (
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <article
                  key={category.id}
                  className="group relative flex min-h-64 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-green-300 hover:shadow-xl hover:shadow-green-950/5"
                >
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-green-500 to-emerald-300 transition-transform duration-300 group-hover:scale-x-100" />

                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-700 transition duration-300 group-hover:bg-green-700 group-hover:text-white">
                      {index % 3 === 0 ? (
                        <BriefcaseBusiness size={22} />
                      ) : index % 3 === 1 ? (
                        <Building2 size={22} />
                      ) : (
                        <UsersRound size={22} />
                      )}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-slate-950 group-hover:text-green-700">
                    {category.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
                    Explore top {category.name.toLowerCase()} roles from leading
                    companies.
                  </p>

                  <Link
                    to={`/jobs/category/${category.id}`}
                    className="mt-6 inline-flex items-center gap-2 self-start text-sm font-bold text-green-700"
                  >
                    Browse jobs{" "}
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-green-900 via-green-800 to-emerald-700 px-6 py-10 text-white shadow-2xl shadow-green-900/10 sm:px-10 lg:px-14">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[36px] border-white/5" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-green-200">
                  <Building2 size={15} /> For employers
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  Ready to find your next great hire?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-green-50/75 sm:text-base">
                  Post a job opening and connect with qualified candidates who
                  are ready to make an impact.
                </p>
              </div>

              <Link
                to="/post"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-green-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-green-50"
              >
                <Plus size={18} /> Post a job
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default JobsSection;
