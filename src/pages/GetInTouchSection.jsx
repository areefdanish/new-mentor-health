import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import emailjs from '@emailjs/browser';

const railOptions = ['Insurance', 'Pool', 'Reimbursement', 'Hybrid'];

const GetInTouchSection = ({ defaultPurpose = 'register' }) => {
  const [purpose, setPurpose] = useState(defaultPurpose);
  const [selectedRails, setSelectedRails] = useState([]);
  const [validationError, setValidationError] = useState('');
  const [companyName, setCompanyName] = useState('')
  const [contactPerson, setContactPerson] = useState('')
  const [designation, setDesignation] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [employeeCount, setEmployeeCount] = useState('')
  const [city, setCity] = useState('')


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
   
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValidationError('');
    
    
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
    const serviceId = "service_i25kztq"
    const templateId = "template_mbabxgj"
    const publicKey = "ztm_8ioFd7k061qjN"
  
    const templateParams = {
      companyName: companyName,
      contactPerson: contactPerson,
      designation: designation,
      email: email,
      phone: phone,
      employeeCount: employeeCount,
      city: city
    }
  
    emailjs.send(serviceId, templateId, templateParams, publicKey)
    .then((response) => {
      console.log("Email sent successfully", response);
      setCompanyName('');
      setContactPerson('')
      setEmail('')
      setDesignation('')
      setPhone('')
      setCity('')
      setEmployeeCount('')
    })
    .catch((err)=>{
      console.log("Email not sent", err);
      
    })
    

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      
      return;
    }

    // Phone number validation (sirf numbers, 10 to 15 digits)
    const phoneDigits = formData.phone.replace(/[\s\-+]/g, '');
    if (!/^\d{10,15}$/.test(phoneDigits)) {
      setValidationError('Please enter a valid phone number (10-15 digits only).');
      return;
    }


   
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
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      />
                  </div>
                  <div className="git-field">
                    <label>CONTACT PERSON *</label>
                    <input
                      type="text"
                      name="contactPerson"
                      required
                      value={contactPerson}
                      onChange={(e)=> setContactPerson(e.target.value)}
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
                      value={designation}
                      onChange={(e)=> setDesignation(e.target.value)}
                      />
                  </div>
                  <div className="git-field">
                    <label>OFFICIAL COMPANY EMAIL *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e)=> setEmail(e.target.value)}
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
                      value={phone}
                      onChange={(e)=> setPhone(e.target.value)}
                      />
                  </div>
                  <div className="git-field">
                    <label>EMPLOYEE COUNT *</label>
                    <input
                      type="number"
                      name="employeeCount"
                      required
                      value={employeeCount}
                      onChange={(e)=> setEmployeeCount(e.target.value)}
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
                      value={city}
                      onChange={(e)=> setCity(e.target.value)}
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
                      value={companyName}
                      onChange={(e)=> setCompanyName(e.target.value)}
                      />
                  </div>
                  <div className="git-field">
                    <label>YOUR NAME *</label>
                    <input
                      type="text"
                      name="contactPerson"
                      required
                      value={contactPerson}
                      onChange={(e)=> setContactPerson(e.target.value)}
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
                      value={email}
                      onChange={(e)=>setEmail(e.target.value)}
                      />
                  </div>
                  <div className="git-field">
                    <label>PHONE NUMBER *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={phone}
                      onChange={(e)=> setPhone(e.target.value)}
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
                      value={companyName}
                      onChange={(e)=> setCompanyName(e.target.value)}
                      />
                  </div>
                  <div className="git-field">
                    <label>WORK EMAIL *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e)=> setEmail(e.target.value)}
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
                      value={phone}
                      onChange={(e)=> setPhone(e.target.value)}
                      />
                  </div>
                  <div className="git-field">
                    <label>EMPLOYEE COUNT *</label>
                    <input
                      type="number"
                      name="employeeCount"
                      required
                      value={employeeCount}
                      onChange={(e)=> setEmployeeCount(e.target.value)}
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
