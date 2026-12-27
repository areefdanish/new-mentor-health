import React from "react";


const InsuranceClosing = () => {
  return (
    <section className="insurance-section">
      <div className="insurance-container">
        <p className="top-tag">INFRASTRUCTURE MODULE TOOL</p>

        <h1 className="main-heading">
          Know Your Insurance <br />
          Cost Before You Commit
        </h1>

        <p className="sub-text">
          Upload your employee data. Define your benefit structure. Get real
          premium estimates across insurers in minutes.
        </p>

        <div className="button-group">
          <a href="/calculator-insurance" className="btn btn-blue">
            Estimate Insurance Premium
          </a>
          <a href="/register" className="btn btn-dark">
            Register Your Company
          </a>
          <a href="/demo" className="btn btn-dark">
            Request Live Demo
          </a>
        </div>

        <p className="bottom-tag">
          CLARITY BEFORE COMMITMENT. CONTROL BEFORE COST.
        </p>
      </div>
    </section>
  );
};

export default InsuranceClosing;
