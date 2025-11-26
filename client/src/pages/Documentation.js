import React from "react";
import Navbar from "../components/Navbar";

const Documentation = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Documentation</h1>
        </div>
        <div className="card">
          <div className="card-header">Getting Started</div>
          <p>Documentation content will be displayed here...</p>
        </div>
      </div>
    </>
  );
};

export default Documentation;
