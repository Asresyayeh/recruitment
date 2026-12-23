import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import JobsSection from "./pages/JobsSection";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import JobsPage from "./pages/JobsPage";
import PostJob from "./pages/PostJob";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import CompanyForm from "./pages/CompanyForm";
import CompanyVerifyPage from "./pages/CompanyVerifyPage";
import EditCompany from "./pages/EditCompany";
import RecruiterJobsPage from "./pages/RecruiterJobsPage";
import EditJob from "./pages/EditJob";
import JobDetail from "./pages/JobDetail";
import JobApply from "./pages/JobApply";
import MyApplications from "./pages/MyApplications";
import JobApplications from "./pages/JopApplications";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import AddCategory from "./pages/AddCategory";

const protect = (page, role) => (
  <ProtectedRoute role={role}>{page}</ProtectedRoute>
);

function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-[56px] min-h-screen">
        <Routes>
          {/* Public */}
          <Route
            path="/"
            element={
              <>
                <Home />
                <About />
                <JobsSection />
                <Contact />
                <Footer />
              </>
            }
          />
          <Route path="/home" element={<Home />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/jobs/:jobId" element={<JobDetail />} />

          {/* Needs login */}
          <Route
            path="/jobs/category/:category"
            element={protect(<JobsPage />)}
          />
          <Route path="/jobs/:jobId/apply" element={protect(<JobApply />)} />
          <Route
            path="/my/applications"
            element={protect(<MyApplications />)}
          />
          <Route path="/profile" element={protect(<Profile />)} />

          {/* Recruiter pages (also need login) */}
          <Route path="/post" element={protect(<PostJob />)} />
          <Route path="/recruiter/create-job" element={protect(<PostJob />)} />
          <Route
            path="/recruiter/dashboard"
            element={protect(<RecruiterDashboard />)}
          />
          <Route path="/dashboard" element={protect(<RecruiterDashboard />)} />
          <Route
            path="/recruiter/create-company"
            element={protect(<CompanyForm />)}
          />
          <Route
            path="/company/verify"
            element={protect(<CompanyVerifyPage />)}
          />
          <Route path="/edit-company" element={protect(<EditCompany />)} />
          <Route
            path="/recruiter-jobs"
            element={protect(<RecruiterJobsPage />)}
          />
          <Route
            path="/recruiter/jobs"
            element={protect(<RecruiterJobsPage />)}
          />
          <Route path="/jobs/edit/:id" element={protect(<EditJob />)} />
          <Route
            path="/jobs/:id/applications"
            element={protect(<JobApplications />)}
          />

          {/* Admin pages */}
          <Route
            path="/admin/dashboard"
            element={protect(<AdminDashboard />, "admin")}
          />
          <Route
            path="/admin/categories/new"
            element={protect(<AddCategory />, "admin")}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
