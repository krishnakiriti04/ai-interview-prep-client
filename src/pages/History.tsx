import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import SessionCard from "../components/SessionCard";
import Navbar from "../components/Navbar";
import SkeletonCard from "../components/SkeletonCard";

const History = () => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        const res = await api.get("/sessions");
        const data = res.data?.data?.sessions.map((item) => {
          return {
            ...item,
            createdAt: new Date(item.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
        });
        setSessions(data);
      } catch (error) {
        setError(error?.message);
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, []);

  useEffect(() => {
    const handleClickOutside = () => setDeleteConfirmId(null);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  if (error) {
    return <h4>Oops, Something went wrong, please try again!!</h4>;
  }

  if (!sessions?.length) {
    return (
      <>
        <h4>No Sessions found, let's start preparing for a Interview</h4>
        <Link to={"/"}> Generate Questions</Link>
      </>
    );
  }

  const executeDelete = async (id) => {
    //optimistic delete
    const previous = sessions;
    setSessions((prev) => prev.filter((i) => i._id !== id));
    setDeleteConfirmId(null);
    try {
      await api.delete(`/sessions/${id}`);
    } catch (error) {
      setSessions(previous);
      setError("Failed to delete the session");
    }
  };

  const handleOnDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (deleteConfirmId === id) {
      executeDelete(id);
    } else {
      setDeleteConfirmId(id);
    }
  };

  const handleRedirect = (id) => {
    navigate(`/session/${id}`);
  };

  return (
    <>
      <Navbar back />
      {loading ? <SkeletonCard /> : null}
      <div>History</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        {sessions?.map((session) => (
          <SessionCard
            key={session._id}
            session={session}
            handleRedirect={handleRedirect}
            handleOnDelete={handleOnDelete}
            deleteConfirmId={deleteConfirmId}
          />
        ))}
      </div>
    </>
  );
};

export default History;
