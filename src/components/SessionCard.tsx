import React from "react";

const SessionCard = ({
  session,
  handleRedirect,
  handleOnDelete,
  deleteConfirmId,
}) => {
  return (
    <div
      role="button"
      tabIndex={0}
      key={session._id}
      style={{
        cursor: "pointer",
        display: "flex",
        width: "90%",
        flexDirection: "column",
        border: "1px solid black",
        justifyContent: "start",
        alignItems: "center",
        textAlign: "left",
        padding: "8px",
        margin: "0 auto",
        background: "transparent",
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleRedirect(session._id);
        }
      }}
      onClick={() => handleRedirect(session._id)}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <h3>{session.jobTitle}</h3>
        <p>{session.interviewType}</p>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <p>{session.company || "-"}</p>
        <div style={{ display: "flex", gap: "16px" }}>
          <p>{session.createdAt}</p>
          <button
            onClick={(e) => {
              handleOnDelete(e, session._id);
            }}
          >
            {deleteConfirmId === session._id
              ? "Are you sure?"
              : "Delete Session"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionCard;
