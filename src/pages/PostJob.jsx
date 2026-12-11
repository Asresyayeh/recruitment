import { useState, useEffect } from "react";
import api from "../api/axios";

const PostJob = () => {
  const initialFormData = {
    title: "",
    description: "",
    location: "",
    type: "",
    salary: "",
    category_id: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch categories from Laravel database
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");

        // Handle both direct array and Laravel {success, data} response
        const categoryData = Array.isArray(res.data) ? res.data : res.data.data;

        setCategories(Array.isArray(categoryData) ? categoryData : []);
      } catch (error) {
        console.error(
          "Error fetching categories:",
          error.response?.data || error.message,
        );

        alert("Failed to load job categories.");
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit job
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const payload = {
        ...formData,
        category_id: Number(formData.category_id),
      };

      const res = await api.post("/jobs", payload);

      alert("Job posted successfully!");

      console.log("Job created:", res.data);

      setFormData(initialFormData);
    } catch (error) {
      console.error(
        "Error posting job:",
        error.response?.data || error.message,
      );

      const message = error.response?.data?.message || "Error posting job.";

      alert(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="w-full py-24 bg-gradient-to-br from-black via-green-900 to-black text-white min-h-screen flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-full max-w-2xl border border-green-500/30">
        <h2 className="text-3xl font-bold mb-8 text-center text-green-400">
          Post a New Job
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Job Title */}
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-black/40 border border-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          {/* Job Description */}
          <textarea
            name="description"
            placeholder="Job Description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-black/40 border border-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          {/* Location */}
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-black/40 border border-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          {/* Job Type */}
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-black/40 border border-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          >
            <option value="">Select Job Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
          </select>

          {/* Salary */}
          <input
            type="text"
            name="salary"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-black/40 border border-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          {/* Dynamic Job Categories */}
          <select
            name="category_id"
            value={formData.category_id}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-black/40 border border-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
            disabled={loadingCategories || categories.length === 0}
          >
            <option value="">
              {loadingCategories
                ? "Loading categories..."
                : categories.length === 0
                  ? "No categories available"
                  : "Select Category"}
            </option>

            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={
              submitting || loadingCategories || categories.length === 0
            }
            className="w-full bg-green-500 hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed text-black font-semibold py-4 rounded-2xl transition duration-300 shadow-lg"
          >
            {submitting ? "Posting Job..." : "Post Job"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default PostJob;
