import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  CheckCircle2,
  MapPin,
  BriefcaseBusiness,
  Wallet,
} from "lucide-react";
import api from "../api/axios";

const JobDetail = () => {
  const { jobId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/jobs/${jobId}`);
        const responseData = res.data;
        const detailJob =
          responseData?.job ||
          responseData?.data?.job ||
          responseData?.data ||
          responseData;
        const listedJob = location.state?.job || {};

        setJob({
          ...listedJob,
          ...detailJob,
          responsibilities:
            detailJob?.responsibilities ?? listedJob.responsibilities,
          requirements: detailJob?.requirements ?? listedJob.requirements,
          application_instructions:
            detailJob?.application_instructions ??
            listedJob.application_instructions,
        });
      } catch (err) {
        console.error(err);
        setError("We couldn't load this job. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId, location.state]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900">
        <div className="mx-auto max-w-5xl animate-pulse rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <div className="h-5 w-32 rounded bg-slate-200" />
          <div className="mt-6 h-10 w-3/4 rounded bg-slate-200" />
          <div className="mt-4 h-5 w-1/2 rounded bg-slate-200" />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="h-24 rounded-2xl bg-slate-100" />
            <div className="h-24 rounded-2xl bg-slate-100" />
            <div className="h-24 rounded-2xl bg-slate-100" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !job) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-20">
        <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">Job unavailable</h1>
          <p className="mt-2 text-sm text-slate-500">
            {error || "This job could not be found."}
          </p>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft size={16} /> Go back
          </button>
        </div>
      </main>
    );
  }

  const skills = job.skills
    ? job.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean)
    : [];

  const postedDate = job.created_at
    ? new Date(job.created_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Recently";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-slate-600 transition hover:text-green-700"
        >
          <ArrowLeft size={18} /> Back to jobs
        </button>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
            <header className="border-b border-slate-100 bg-gradient-to-r from-green-50 via-white to-white p-6 sm:p-10">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                  <CheckCircle2 size={14} /> Active opportunity
                </span>
                {job.status && (
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold capitalize text-slate-600">
                    {job.status}
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                {job.title}
              </h1>

              <p className="mt-4 flex items-center gap-2 text-base font-semibold text-green-700">
                <Building2 size={18} />{" "}
                {job.company?.name || "Company not listed"}
              </p>
            </header>

            <div className="p-6 sm:p-10">
              <section className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                  <span className="rounded-xl bg-green-50 p-2 text-green-700">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Location
                    </p>
                    <p className="mt-1 font-semibold">
                      {job.location || "Not specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                  <span className="rounded-xl bg-blue-50 p-2 text-blue-700">
                    <BriefcaseBusiness size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Job type
                    </p>
                    <p className="mt-1 font-semibold">
                      {job.type || "Not specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                  <span className="rounded-xl bg-amber-50 p-2 text-amber-700">
                    <Wallet size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Salary
                    </p>
                    <p className="mt-1 font-semibold">
                      {job.salary || "Negotiable"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                  <span className="rounded-xl bg-violet-50 p-2 text-violet-700">
                    <CalendarDays size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Posted
                    </p>
                    <p className="mt-1 font-semibold">{postedDate}</p>
                  </div>
                </div>
              </section>

              {skills.length > 0 && (
                <section className="mt-10">
                  <h2 className="text-xl font-bold">Required skills</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-full border border-green-200 bg-green-50 px-3.5 py-2 text-sm font-semibold text-green-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              <section className="mt-10">
                <h2 className="text-xl font-bold">About this role</h2>
                <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
                  {job.description || "No job description has been provided."}
                </p>
              </section>

              {[
                ["Responsibilities", job.responsibilities],
                ["Requirements", job.requirements],
                ["How to apply", job.application_instructions],
              ].map(
                ([heading, content]) =>
                  content && (
                    <section className="mt-10" key={heading}>
                      <h2 className="text-xl font-bold">{heading}</h2>
                      <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
                        {content}
                      </p>
                    </section>
                  ),
              )}
            </div>
          </article>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-slate-500">
              Interested in this role?
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              Take the next step
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Submit your application and let the recruiter know you're ready.
            </p>
            <button
              type="button"
              onClick={() => navigate(`/jobs/${job.id}/apply`)}
              className="mt-6 w-full rounded-xl bg-green-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-600/20 transition hover:-translate-y-0.5 hover:bg-green-700"
            >
              Apply for this job
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default JobDetail;
