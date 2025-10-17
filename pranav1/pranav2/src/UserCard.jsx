import React from "react";

function UserCard({ name, age, bio }) {
  const cardStyle = {
    border: "2px solid #ccc",
    borderRadius: "12px",
    padding: "20px",
    width: "250px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
    margin: "20px auto",
    fontFamily: "Arial, sans-serif",
  };

  const nameStyle = { fontSize: "20px", fontWeight: "bold", color: "#333" };
  const ageStyle = { color: "#666", margin: "5px 0" };
  const bioStyle = { fontStyle: "italic", color: "#555" };

  return (
    <div style={cardStyle}>
      <h2 style={nameStyle}>{name}</h2>
      <p style={ageStyle}>Age: {age}</p>
      <p style={bioStyle}>{bio}</p>
    </div>
  );
}

export default UserCard;
