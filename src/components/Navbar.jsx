import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  ChevronDown,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Settings,
  UserRound,
  X,
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const accountRef = useRef(null);
  const location = useLocation();
  const isAuthenticated = Boolean(localStorage.getItem("token"));
  const isOverlayPage =
    location.pathname === "/" || location.pathname === "/home";
  const useLightHeader = scrolled || !isOverlayPage;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!accountRef.current?.contains(event.target)) setAccountOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setAccountOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setAccountOpen(false);
  }, [location.pathname, location.hash]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setAccountOpen(false);
    setIsOpen(false);
    window.location.href = "/login";
  };

  const navLinkClass = (active = false) =>
    `relative py-2 text-sm font-semibold transition-colors ${
      useLightHeader
        ? active
          ? "text-green-700"
          : "text-slate-600 hover:text-green-700"
        : active
          ? "text-green-300"
          : "text-white/85 hover:text-green-300"
    }`;

  const publicLinks = [
    { label: "Home", to: "/#home" },
    { label: "Jobs", to: "/#jobs" },
    { label: "About", to: "/#about" },
    { label: "Contact", to: "/#contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 border-b transition-all duration-300 ${
        useLightHeader
          ? "border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl"
          : "border-white/10 bg-slate-950/20 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
          aria-label="RecruitPro home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white shadow-lg shadow-green-950/15">
            <BriefcaseBusiness size={20} strokeWidth={2.2} />
          </span>
          <span
            className={`text-xl font-bold tracking-tight transition-colors ${
              useLightHeader ? "text-slate-950" : "text-white"
            }`}
          >
            Recruit<span className="text-green-500">Pro</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary navigation"
        >
          {publicLinks.map((link) => {
            const active =
              link.to === "/#home"
                ? location.pathname === "/" &&
                  (!location.hash || location.hash === "#home")
                : location.hash === link.to.slice(1);

            return (
              <a
                key={link.label}
                href={link.to}
                className={navLinkClass(active)}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 rounded-full bg-green-500 transition-all ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}

          {isAuthenticated ? (
            <div className="relative" ref={accountRef}>
              <button
                type="button"
                onClick={() => setAccountOpen((open) => !open)}
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-bold transition ${
                  useLightHeader
                    ? "border-slate-200 bg-slate-50 text-slate-700 hover:border-green-300 hover:bg-green-50"
                    : "border-white/15 bg-white/10 text-white hover:bg-white/15"
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-600 text-white">
                  <UserRound size={16} />
                </span>
                Account
                <ChevronDown
                  size={15}
                  className={`transition-transform ${accountOpen ? "rotate-180" : ""}`}
                />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-950/10"
                >
                  <NavLink
                    to="/profile"
                    role="menuitem"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-green-50 hover:text-green-700"
                  >
                    <UserRound size={17} /> Profile
                  </NavLink>
                  <NavLink
                    to="/my/applications"
                    role="menuitem"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-green-50 hover:text-green-700"
                  >
                    <BriefcaseBusiness size={17} /> My applications
                  </NavLink>
                  <NavLink
                    to="/recruiter/dashboard"
                    role="menuitem"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-green-50 hover:text-green-700"
                  >
                    <LayoutDashboard size={17} /> Dashboard
                  </NavLink>
                  <div className="my-2 h-px bg-slate-100" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <LogOut size={17} /> Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className={`inline-flex h-10 items-center rounded-xl px-4 text-sm font-bold transition ${
                  useLightHeader
                    ? "text-slate-700 hover:bg-slate-100"
                    : "text-white hover:bg-white/10"
                }`}
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-green-500 px-4 text-sm font-bold text-green-950 shadow-lg shadow-green-950/10 transition hover:-translate-y-0.5 hover:bg-green-400"
              >
                <LogIn size={16} /> Sign up
              </Link>
            </div>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className={`flex h-10 w-10 items-center justify-center rounded-xl border transition md:hidden ${
            useLightHeader
              ? "border-slate-200 bg-slate-50 text-slate-800"
              : "border-white/15 bg-white/10 text-white"
          }`}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 py-4 shadow-xl md:hidden">
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {publicLinks.map((link) => (
              <a
                key={link.label}
                href={link.to}
                className="rounded-xl px-3 py-3 text-sm font-bold text-slate-700 transition hover:bg-green-50 hover:text-green-700"
              >
                {link.label}
              </a>
            ))}

            <div className="my-2 h-px bg-slate-100" />

            {isAuthenticated ? (
              <>
                <NavLink
                  to="/profile"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-slate-700 hover:bg-green-50 hover:text-green-700"
                >
                  <Settings size={17} /> Profile
                </NavLink>
                <NavLink
                  to="/my/applications"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-slate-700 hover:bg-green-50 hover:text-green-700"
                >
                  <BriefcaseBusiness size={17} /> My applications
                </NavLink>
                <NavLink
                  to="/recruiter/dashboard"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-slate-700 hover:bg-green-50 hover:text-green-700"
                >
                  <LayoutDashboard size={17} /> Dashboard
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-red-600 hover:bg-red-50"
                >
                  <LogOut size={17} /> Log out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/login"
                  className="flex h-11 items-center justify-center rounded-xl border border-slate-200 text-sm font-bold text-slate-700"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-green-500 text-sm font-bold text-green-950"
                >
                  <LogIn size={16} /> Sign up
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
