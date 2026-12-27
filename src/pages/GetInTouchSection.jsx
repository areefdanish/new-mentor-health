import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const railOptions = ['Insurance', 'Pool', 'Reimbursement', 'Hybrid'];

const GetInTouchSection = ({ defaultPurpose = 'register' }) => {
  const [purpose, setPurpose] = useState(defaultPurpose);
  const [selectedRails, setSelectedRails] = useState([]);
  const [validationError, setValidationError] = useState('');
  const [showServerError, setShowServerError] = useState(false);

  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    designation: '',
    email: '',
    phone: '',
    employeeCount: '',
    city: '',
    currentModel: '',
    preferredTime: '',
    areasOfInterest: '',
  });

  const handlePurposeChange = (newPurpose) => {
    setPurpose(newPurpose);
    setValidationError('');
    setShowServerError(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValidationError('');
    setShowServerError(false);
  };

  const toggleRail = (rail) => {
    if (selectedRails.includes(rail)) {
      setSelectedRails(selectedRails.filter((item) => item !== rail));
    } else {
      setSelectedRails([...selectedRails, rail]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');
    setShowServerError(false);

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setValidationError('Please enter a valid verified email address (e.g. name@company.com).');
      return;
    }

    // Phone number validation (sirf numbers, 10 to 15 digits)
    const phoneDigits = formData.phone.replace(/[\s\-+]/g, '');
    if (!/^\d{10,15}$/.test(phoneDigits)) {
      setValidationError('Please enter a valid phone number (10-15 digits only).');
      return;
    }

    // Valid inputs ke baad aage nahi jayega, screenshot wala error alert show karega
    setShowServerError(true);
  };

  return (
    <>
    <Navbar/>
    <section className="plate" style={{ paddingTop: '130px' }}>
      <div className="git-wrapper">
        {/* Left Column */}
        <div className="git-left">
          <p className="small-text">GET IN TOUCH</p>
          <h1 className="git-heading">
            Let's Design the <br />
            Right Healthcare <br />
            Model for <br />
            Your Company
          </h1>
          <p className="git-subtext">
            Whether you want to compare insurers, move from reimbursement to
            governance, control pool spend, or build a multi-rail healthcare
            system, Mentor can help you structure the right model.
          </p>

          {/* 3 Purpose Selector Buttons */}
          <div className="git-purpose-list">
            <button
              type="button"
              onClick={() => handlePurposeChange('register')}
              className={`git-purpose-btn ${purpose === 'register' ? 'active' : ''}`}
              >
              <span>Register Your Company</span>
              <small>SELECT PURPOSE</small>
            </button>

            <button
              type="button"
              onClick={() => handlePurposeChange('demo')}
              className={`git-purpose-btn ${purpose === 'demo' ? 'active' : ''}`}
              >
              <span>Request Live Demo</span>
              <small>SELECT PURPOSE</small>
            </button>

            <button
              type="button"
              onClick={() => handlePurposeChange('quote')}
              className={`git-purpose-btn ${purpose === 'quote' ? 'active' : ''}`}
              >
              <span>Request Formal Quote</span>
              <small>SELECT PURPOSE</small>
            </button>
          </div>

          {/* Corporate Business Team Card */}
          <div className="git-team-box">
            <span className="git-team-label">CORPORATE BUSINESS TEAM</span>
            <a href="mailto:corporatebusiness@thementorhealth.com">
              corporatebusiness@thementorhealth.com
            </a>
          </div>
        </div>

        {/* Right Column: Dynamic Form Card */}
        <div className="git-form-card">
          {purpose === 'register' && (
            <>
              <h2>Register Your Company</h2>
              <p className="git-form-sub">
                Please provide your details and we will get back to you.
              </p>

              <form onSubmit={handleSubmit} className="git-form">
                <div className="git-row-2">
                  <div className="git-field">
                    <label>COMPANY NAME *</label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleChange}
                      />
                  </div>
                  <div className="git-field">
                    <label>CONTACT PERSON *</label>
                    <input
                      type="text"
                      name="contactPerson"
                      required
                      value={formData.contactPerson}
                      onChange={handleChange}
                      />
                  </div>
                </div>

                <div className="git-row-2">
                  <div className="git-field">
                    <label>DESIGNATION *</label>
                    <input
                      type="text"
                      name="designation"
                      required
                      value={formData.designation}
                      onChange={handleChange}
                      />
                  </div>
                  <div className="git-field">
                    <label>OFFICIAL COMPANY EMAIL *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      />
                  </div>
                </div>

                <div className="git-row-2">
                  <div className="git-field">
                    <label>PHONE NUMBER *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      />
                  </div>
                  <div className="git-field">
                    <label>EMPLOYEE COUNT *</label>
                    <input
                      type="number"
                      name="employeeCount"
                      required
                      value={formData.employeeCount}
                      onChange={handleChange}
                      />
                  </div>
                </div>

                <div className="git-row-2">
                  <div className="git-field">
                    <label>CITY *</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      />
                  </div>
                  <div className="git-field">
                    <label>CURRENT HEALTHCARE MODEL *</label>
                    <select
                      name="currentModel"
                      required
                      value={formData.currentModel}
                      onChange={handleChange}
                      >
                      <option value="">Select Option</option>
                      <option value="Insurance">Insurance</option>
                      <option value="Self-Funded / Reimbursement">Self-Funded / Reimbursement</option>
                      <option value="No Current Plan">No Current Plan</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>
                </div>

                {validationError && (
                    <div className="git-error-box">{validationError}</div>
                )}

                {showServerError && (
                    <div className="git-error-box">
                    We could not send your request. Please try again, or email{' '}
                    <b>corporatebusiness@thementorhealth.com</b>.
                  </div>
                )}

                <button type="submit" className="git-submit-btn">
                  Complete Registration
                </button>
              </form>
            </>
          )}

          {purpose === 'demo' && (
              <>
              <h2>Request Live Demo</h2>
              <p className="git-form-sub">
                Please provide your details and we will get back to you.
              </p>

              <form onSubmit={handleSubmit} className="git-form">
                <div className="git-row-2">
                  <div className="git-field">
                    <label>COMPANY NAME *</label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleChange}
                      />
                  </div>
                  <div className="git-field">
                    <label>YOUR NAME *</label>
                    <input
                      type="text"
                      name="contactPerson"
                      required
                      value={formData.contactPerson}
                      onChange={handleChange}
                      />
                  </div>
                </div>

                <div className="git-row-2">
                  <div className="git-field">
                    <label>WORK EMAIL *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      />
                  </div>
                  <div className="git-field">
                    <label>PHONE NUMBER *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      />
                  </div>
                </div>

                <div className="git-field">
                  <label>PREFERRED TIME</label>
                  <input
                    type="text"
                    name="preferredTime"
                    placeholder="e.g. Tuesday Afternoon"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    />
                </div>

                <div className="git-field">
                  <label>AREAS OF INTEREST</label>
                  <textarea
                    name="areasOfInterest"
                    rows="3"
                    placeholder="How can Mentor help your company?"
                    value={formData.areasOfInterest}
                    onChange={handleChange}
                    ></textarea>
                </div>

                {validationError && (
                    <div className="git-error-box">{validationError}</div>
                )}

                {showServerError && (
                    <div className="git-error-box">
                    We could not send your request. Please try again, or email{' '}
                    <b>corporatebusiness@thementorhealth.com</b>.
                  </div>
                )}

                <button type="submit" className="git-submit-btn">
                  Request Live Demo
                </button>
              </form>
            </>
          )}

          {purpose === 'quote' && (
              <>
              <h2>Request Formal Quote</h2>
              <p className="git-form-sub">
                Please provide your details and we will get back to you.
              </p>

              <form onSubmit={handleSubmit} className="git-form">
                <div className="git-row-2">
                  <div className="git-field">
                    <label>COMPANY NAME *</label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleChange}
                      />
                  </div>
                  <div className="git-field">
                    <label>WORK EMAIL *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      />
                  </div>
                </div>

                <div className="git-row-2">
                  <div className="git-field">
                    <label>PHONE NUMBER *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      />
                  </div>
                  <div className="git-field">
                    <label>EMPLOYEE COUNT *</label>
                    <input
                      type="number"
                      name="employeeCount"
                      required
                      value={formData.employeeCount}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="git-field">
                  <label>INTEREST IN RAILS (SELECT ALL THAT APPLY)</label>
                  <div className="git-rails-pills">
                    {railOptions.map((rail) => (
                        <button
                        key={rail}
                        type="button"
                        onClick={() => toggleRail(rail)}
                        className={`git-rail-pill ${
                            selectedRails.includes(rail) ? 'selected' : ''
                        }`}
                        >
                        {rail}
                      </button>
                    ))}
                  </div>
                </div>

                {validationError && (
                    <div className="git-error-box">{validationError}</div>
                )}

                {showServerError && (
                    <div className="git-error-box">
                    We could not send your request. Please try again, or email{' '}
                    <b>corporatebusiness@thementorhealth.com</b>.
                  </div>
                )}

                <button type="submit" className="git-submit-btn">
                  Request Formal Quote
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
    <Footer/>
          </>
  );
};

export default GetInTouchSection;
