import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const INTERVIEW_TYPES = ["Technical", "Behavioural", "System Design", "HR"];
const LOADING_LABELS = [
  "Please wait...",
  "Analyzing job description...",
  "Crafting your questions...",
  "Looking up company details",
];

export default function Generate() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    jobTitle: "",
    company: "",
    interviewType: "",
    jobDescription: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [labelIndex, setLabelIndex] = useState(0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/sessions/generate", form);
      navigate(`/session/${res.data.data.session._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate questions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let intervalId = null;

    if (loading) {
      intervalId = setInterval(() => {
        setLabelIndex((prevIndex) => (prevIndex + 1) % LOADING_LABELS.length);
      }, 4000); // Rotates every 2 seconds
    } else {
      setLabelIndex(0); // Reset index when loading stops
    }

    // 3. Clean up timer on unmount or when loading changes
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [loading]);

  return (
    <div style={{ display: "flex", gap: "8px", flexDirection: "column" }}>
      <Navbar />

      <h1>Generate Interview Questions</h1>
      {!user && (
        <p>
          You're in guest mode — questions won't be saved.{" "}
          <Link to="/register">Create an account</Link> to save your history.
        </p>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div>
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "16px",
            flexDirection: "column",
            width: "400px",
            justifyContent: "center",
            margin: "0 auto",
          }}
        >
          <input
            name="jobTitle"
            placeholder="Job Title *"
            value={form.jobTitle}
            onChange={handleChange}
            required
          />
          <input
            name="company"
            placeholder="Company (optional)"
            value={form.company}
            onChange={handleChange}
          />
          <select
            name="interviewType"
            value={form.interviewType}
            onChange={handleChange}
            required
          >
            <option value="">Select Interview Type *</option>
            {INTERVIEW_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <textarea
            name="jobDescription"
            placeholder="Paste the job description here *"
            value={form.jobDescription}
            onChange={handleChange}
            rows={8}
            required
            minLength={100}
            maxLength={300}
          />
          <button type="submit">
            {loading ? LOADING_LABELS[labelIndex] : "Generate Questions"}
          </button>
        </form>
      </div>
    </div>
  );
}
