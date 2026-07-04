// src/pages/Session.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const DIFFICULTY_COLORS = {
  Easy: { background: "#C5EDD9", color: "#085041" },
  Medium: { background: "#FAEEDA", color: "#633806" },
  Hard: { background: "#FFD6D6", color: "#7A0000" },
};

export default function Session() {
  const { id } = useParams();
  const { user } = useAuth();
  const [session, setSession] = useState(null);
  const [expanded, setExpanded] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Invalid Session Id, Please select a valid session id");
      return;
    }
    api
      .get(`/sessions/${id}`)
      .then((res) => setSession(res.data.data.session))
      .catch((err) =>
        setError(err.response?.data?.message || "Failed to load session"),
      )
      .finally(() => setLoading(false));
  }, [id]);

  const toggleAnswer = (index) => {
    setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  if (loading) return <p>Loading questions...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!session)
    return (
      <>
        <p>Oops! No session found.</p>
        <Link to="/">Generate new questions</Link>
      </>
    );

  return (
    <div>
      <Navbar back />

      {!session.user && session.isGuest ? (
        <p>
          Like these questions? click{" "}
          <Link to={`/register?redirectTo=/session/${session._id}`}>here</Link>{" "}
          create an account to save your history
        </p>
      ) : null}

      <h1>
        {session.jobTitle} {session.company && `@ ${session.company}`}
      </h1>
      <p>
        {session.interviewType} Interview • {session.questions.length} Questions
      </p>

      {session.questions.map((q, i) => (
        <div
          key={i}
          style={{
            border: "1px solid #ccc",
            borderRadius: 8,
            padding: 16,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <p>
              <strong>
                Q{i + 1}. {q.question}
              </strong>
            </p>
            <span
              style={{
                ...DIFFICULTY_COLORS[q.difficulty],
                padding: "3px 10px",
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 500,
                flexShrink: 0,
                marginLeft: 12,
              }}
            >
              {q.difficulty}
            </span>
          </div>

          <button onClick={() => toggleAnswer(i)}>
            {expanded[i] ? "Hide Answer" : "Show Answer"}
          </button>

          {expanded[i] && (
            <div
              style={{
                marginTop: 12,
                padding: 12,
                background: "#f8f8f8",
                borderRadius: 6,
              }}
            >
              <p>{q.modelAnswer}</p>
            </div>
          )}
        </div>
      ))}

      <Link to="/">Generate Another</Link>
    </div>
  );
}
