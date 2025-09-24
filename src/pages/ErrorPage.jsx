import React from "react";
import { useNavigate } from "react-router-dom";

function error() {
  const navigate = useNavigate();
  return (
    <div className="error-page">
      <img src="/src/assets/error.jpg" alt="" />
      <h1>Error404</h1>
      <h1>Page Not Found</h1>
      <button className="back" onClick={() => navigate("/")}>
        Go Back
      </button>
    </div>
  );
}

export default error;
