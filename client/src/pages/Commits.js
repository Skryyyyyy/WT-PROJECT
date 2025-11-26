import React from "react";
import Navbar from "../components/Navbar";

const Commits = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Commits</h1>
        </div>
        <div className="card">
          <p>Commit history will be displayed here...</p>
        </div>
      </div>
    </>
  );
};

export default Commits;
