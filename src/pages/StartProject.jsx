import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { submitProjectInquiry } from '../services/projectInquiryService';

export const StartProject = () => {
  useSEO(
    'Start a Project — GameChanger POS',
    'Tell us what you want to build. Our guided discovery process helps us understand your business, current workflows, and the exact software system you need.'
  );

  const [step, setStep] = useState(1);
  const totalSteps = 10;

  // Form State
  const [formData, setFormData] = useState({
    // Step 1
    name: '',
    business: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    // Step 2
    services: [],
    // Step 3
    businessActivity: '',
    teamSize: '',
    customerType: '',
    // Step 4
    currentProcess: '',
    // Step 5
    coreProblem: '',
    // Step 6
    systemVision: '',
    // Step 7
    features: [],
    // Step 8
    budget: '',
    // Step 9
    timeline: '',
    // Step 10
    additionalNotes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  // Field change helper
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  // Toggle multi-select array helper
  const toggleArrayItem = (field, item) => {
    setFormData((prev) => {
      const exists = prev[field].includes(item);
      const updated = exists ? prev[field].filter((x) => x !== item) : [...prev[field], item];
      return { ...prev, [field]: updated };
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  // Step Validation
  const validateStep = (currentStep) => {
    const errs = {};

    if (currentStep === 1) {
      if (!formData.name.trim()) errs.name = 'Please provide your full name.';
      if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errs.email = 'Please provide a valid email address.';
      }
    }

    if (currentStep === 2) {
      if (formData.services.length === 0) {
        errs.services = 'Please choose at least one solution or service.';
      }
    }

    if (currentStep === 5) {
      if (!formData.coreProblem.trim() || formData.coreProblem.trim().length < 10) {
        errs.coreProblem = 'Please briefly describe the bottleneck or challenge (at least a few words).';
      }
    }

    if (currentStep === 6) {
      if (!formData.systemVision.trim() || formData.systemVision.trim().length < 10) {
        errs.systemVision = 'Please describe what you would like the system to do.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(totalSteps, prev + 1));
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(step)) return;

    setIsSubmitting(true);
    try {
      const result = await submitProjectInquiry(formData);
      setSubmissionResult(result);
    } catch (err) {
      setErrors({ submit: err.message || 'Submission encountered an issue. Please retry.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // If completed, render elegant confirmation screen
  if (submissionResult) {
    return (
      <main style={{ paddingTop: '160px', paddingBottom: '140px', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: '680px', textAlign: 'center' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(39, 202, 64, 0.12)',
              color: '#27CA40',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              margin: '0 auto 24px'
            }}
          >
            ✓
          </div>

          <p className="section-label" style={{ color: '#27CA40', fontWeight: 600 }}>INQUIRY REGISTERED</p>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', fontWeight: 300, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
            Request received.
          </h1>

          <p style={{ fontSize: '1.05rem', color: '#6B6B6B', lineHeight: 1.8, marginBottom: '2.5rem', fontWeight: 300 }}>
            Thank you for telling us about your project. We'll thoroughly review your specifications and operational requirements, and get in touch with you.
          </p>

          <div style={{ background: '#F2F1EF', padding: '18px 24px', borderRadius: '8px', display: 'inline-block', marginBottom: '3rem', fontSize: '0.8rem', color: '#1A1A1A' }}>
            <span style={{ color: '#999', display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
              Reference Identification
            </span>
            <strong>{submissionResult.inquiryId}</strong>
          </div>

          <div>
            <Link to="/" className="btn btn--primary">
              RETURN TO HOMEPAGE
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: '120px', minHeight: '80vh' }}>
      {/* Wizard Header */}
      <section style={{ padding: '50px 0 30px' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
            <p className="section-label" style={{ margin: 0 }}>PROJECT DISCOVERY PROCESS</p>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#7A2D3A', letterSpacing: '0.1em' }}>
              0{step} / {totalSteps}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)', fontWeight: 300, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            Tell us what you want to build.
          </h1>
          <p style={{ fontSize: '1rem', color: '#6B6B6B', lineHeight: 1.7, fontWeight: 300 }}>
            Tell us about your business, your current process, and what you want the technology to accomplish.
          </p>

          {/* Progress bar */}
          <div style={{ width: '100%', height: '3px', background: 'rgba(26,26,26,0.08)', marginTop: '2rem', borderRadius: '2px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${(step / totalSteps) * 100}%`,
                height: '100%',
                background: '#7A2D3A',
                transition: 'width 0.3s ease'
              }}
            />
          </div>
        </div>
      </section>

      {/* Wizard Body Card */}
      <section style={{ padding: '20px 0 100px' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <div style={{ background: '#fff', borderRadius: '12px', padding: 'clamp(28px, 5vw, 50px)', border: '1px solid rgba(26,26,26,0.08)', boxShadow: '0 10px 40px rgba(0,0,0,0.04)' }}>
            
            {/* STEP 1: ABOUT YOU */}
            {step === 1 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 01
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '1.5rem' }}>About You & Your Business</h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Alexander Wright"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    {errors.name && <span style={{ color: '#DC2626', fontSize: '0.7rem', marginTop: '4px', display: 'block' }}>{errors.name}</span>}
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Business / Company Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Apparel Retail"
                      value={formData.business}
                      onChange={(e) => handleChange('business', e.target.value)}
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Email Address *</label>
                    <input
                      type="email"
                      placeholder="alexander@company.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                    {errors.email && <span style={{ color: '#DC2626', fontSize: '0.7rem', marginTop: '4px', display: 'block' }}>{errors.email}</span>}
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Phone / WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Country</label>
                    <input
                      type="text"
                      placeholder="e.g. United States"
                      value={formData.country}
                      onChange={(e) => handleChange('country', e.target.value)}
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label>City</label>
                    <input
                      type="text"
                      placeholder="e.g. New York"
                      value={formData.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: WHAT DO YOU NEED */}
            {step === 2 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 02
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '0.5rem' }}>What do you need?</h2>
                <p style={{ fontSize: '0.85rem', color: '#6B6B6B', marginBottom: '1.5rem' }}>
                  Select all services and software categories that apply to your project.
                </p>

                <div className="form-options" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                  {[
                    'Point of Sale (POS) System',
                    'Business Management System',
                    'Restaurant Management System',
                    'Corporate / Brand Website',
                    'E-Commerce Online Store',
                    'Inventory Management System',
                    'Workflow Automation Tools',
                    'Custom Proprietary Software',
                    'System Modernization / Redesign',
                    'Other Specialized Technology'
                  ].map((service) => {
                    const isChecked = formData.services.includes(service);
                    return (
                      <label
                        key={service}
                        className="form-option"
                        style={{
                          borderColor: isChecked ? '#7A2D3A' : 'rgba(0,0,0,0.08)',
                          background: isChecked ? 'rgba(122, 45, 58, 0.04)' : '#fff',
                          padding: '14px'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleArrayItem('services', service)}
                        />
                        <span style={{ fontWeight: isChecked ? 600 : 400 }}>{service}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.services && <span style={{ color: '#DC2626', fontSize: '0.7rem', marginTop: '8px', display: 'block' }}>{errors.services}</span>}
              </div>
            )}

            {/* STEP 3: ABOUT YOUR BUSINESS */}
            {step === 3 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 03
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '1.5rem' }}>About Your Business</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>What does your business do?</label>
                    <input
                      type="text"
                      placeholder="e.g. Specialty coffee roaster with 3 retail cafes and wholesale delivery"
                      value={formData.businessActivity}
                      onChange={(e) => handleChange('businessActivity', e.target.value)}
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label>How many people will use the system daily?</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginTop: '8px' }}>
                      {['1–5 Users', '6–20 Users', '21–50 Users', '50+ Users'].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => handleChange('teamSize', size)}
                          style={{
                            padding: '10px',
                            borderRadius: '6px',
                            border: '1px solid',
                            borderColor: formData.teamSize === size ? '#7A2D3A' : 'rgba(0,0,0,0.1)',
                            background: formData.teamSize === size ? 'rgba(122, 45, 58, 0.05)' : '#FAFAF8',
                            color: formData.teamSize === size ? '#7A2D3A' : '#1A1A1A',
                            fontWeight: formData.teamSize === size ? 600 : 400,
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label>What type of customers do you serve?</label>
                    <input
                      type="text"
                      placeholder="e.g. In-person retail walk-ins, B2B wholesale buyers, online shoppers"
                      value={formData.customerType}
                      onChange={(e) => handleChange('customerType', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: CURRENT PROCESS */}
            {step === 4 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 04
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '0.5rem' }}>Your Current Process</h2>
                <p style={{ fontSize: '0.85rem', color: '#6B6B6B', marginBottom: '1.5rem' }}>
                  How are you currently managing this process? Are you using spreadsheets, pen and paper, or an off-the-shelf software tool?
                </p>

                <div className="form-group">
                  <textarea
                    rows={6}
                    placeholder="Describe what you use today and how tasks are handled between staff..."
                    value={formData.currentProcess}
                    onChange={(e) => handleChange('currentProcess', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* STEP 5: THE PROBLEM */}
            {step === 5 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 05
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '0.5rem' }}>The Problem to Solve</h2>
                <p style={{ fontSize: '0.85rem', color: '#6B6B6B', marginBottom: '1.5rem' }}>
                  What is the primary bottleneck, friction point, or limitation you want technology to eliminate?
                </p>

                <div className="form-group">
                  <textarea
                    rows={6}
                    placeholder="e.g. Stock discrepancies between stores, long checkout lines, manual double entry in accounting..."
                    value={formData.coreProblem}
                    onChange={(e) => handleChange('coreProblem', e.target.value)}
                  />
                  {errors.coreProblem && <span style={{ color: '#DC2626', fontSize: '0.7rem', marginTop: '4px', display: 'block' }}>{errors.coreProblem}</span>}
                </div>
              </div>
            )}

            {/* STEP 6: WHAT DO YOU WANT TO BUILD */}
            {step === 6 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 06
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '0.5rem' }}>Your System Vision</h2>
                <p style={{ fontSize: '0.85rem', color: '#6B6B6B', marginBottom: '1.5rem' }}>
                  Describe the system or website you have in mind. What would an ideal day using this technology look like?
                </p>

                <div className="form-group">
                  <textarea
                    rows={6}
                    placeholder="Describe the desired user experience, what screens you want, or specific device requirements..."
                    value={formData.systemVision}
                    onChange={(e) => handleChange('systemVision', e.target.value)}
                  />
                  {errors.systemVision && <span style={{ color: '#DC2626', fontSize: '0.7rem', marginTop: '4px', display: 'block' }}>{errors.systemVision}</span>}
                </div>
              </div>
            )}

            {/* STEP 7: FEATURES */}
            {step === 7 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 07
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '0.5rem' }}>Key Features Needed</h2>
                <p style={{ fontSize: '0.85rem', color: '#6B6B6B', marginBottom: '1.5rem' }}>
                  Select the specific functional capabilities you want included in the build.
                </p>

                <div className="form-options" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                  {[
                    'Instant Sales Counter & Barcode Scanning',
                    'Multi-Location Stock & Inventory Control',
                    'Customer Relationship Profiles & History',
                    'Employee Timecards & Permission Roles',
                    'Automated Revenue & Margin Reporting',
                    'Online Order Intake & Curbside Pickup',
                    'Contactless & Mobile Split Payments',
                    'Kitchen Display System (KDS)',
                    'Automated SMS / Email Client Alerts',
                    'Offline Mode Local Sync Resiliency',
                    'Custom Webhook & API Integrations',
                    'Exportable Accounting / CSV Reports'
                  ].map((feat) => {
                    const isChecked = formData.features.includes(feat);
                    return (
                      <label
                        key={feat}
                        className="form-option"
                        style={{
                          borderColor: isChecked ? '#7A2D3A' : 'rgba(0,0,0,0.08)',
                          background: isChecked ? 'rgba(122, 45, 58, 0.04)' : '#fff',
                          padding: '12px'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleArrayItem('features', feat)}
                        />
                        <span style={{ fontSize: '0.75rem', fontWeight: isChecked ? 600 : 400 }}>{feat}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 8: BUDGET (OPTIONAL) */}
            {step === 8 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 08
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '0.5rem' }}>Target Investment / Budget (Optional)</h2>
                <p style={{ fontSize: '0.85rem', color: '#6B6B6B', marginBottom: '1.5rem' }}>
                  Do not feel pressured to select an option if you prefer to evaluate initial estimates first.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                  {[
                    { label: 'Initial Assessment / Feasibility', sub: 'Scoped exploratory build' },
                    { label: 'Standard Practical System', sub: 'Targeted single-discipline build' },
                    { label: 'Full Operating Platform', sub: 'Multi-location / multi-terminal system' },
                    { label: 'Enterprise / Proprietary Architecture', sub: 'Deep integrations and custom pipelines' },
                    { label: 'Prefer to discuss during consultation', sub: 'Open to recommendations' }
                  ].map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => handleChange('budget', b.label)}
                      style={{
                        padding: '16px',
                        textAlign: 'left',
                        borderRadius: '8px',
                        border: '1px solid',
                        borderColor: formData.budget === b.label ? '#7A2D3A' : 'rgba(0,0,0,0.08)',
                        background: formData.budget === b.label ? 'rgba(122, 45, 58, 0.04)' : '#FAFAF8',
                        cursor: 'pointer'
                      }}
                    >
                      <strong style={{ fontSize: '0.8rem', display: 'block', color: formData.budget === b.label ? '#7A2D3A' : '#1A1A1A' }}>
                        {b.label}
                      </strong>
                      <span style={{ fontSize: '0.68rem', color: '#6B6B6B' }}>{b.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 9: TIMELINE */}
            {step === 9 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 09
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '0.5rem' }}>Deployment Timeline</h2>
                <p style={{ fontSize: '0.85rem', color: '#6B6B6B', marginBottom: '1.5rem' }}>
                  When do you ideally need this software deployed and operating in your business?
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  {[
                    'As soon as possible',
                    'Within 1 month',
                    '1–3 months',
                    '3–6 months',
                    'Flexible / Exploratory'
                  ].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleChange('timeline', t)}
                      style={{
                        padding: '16px',
                        borderRadius: '8px',
                        border: '1px solid',
                        borderColor: formData.timeline === t ? '#7A2D3A' : 'rgba(0,0,0,0.08)',
                        background: formData.timeline === t ? 'rgba(122, 45, 58, 0.04)' : '#FAFAF8',
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        fontWeight: formData.timeline === t ? 600 : 400,
                        color: formData.timeline === t ? '#7A2D3A' : '#1A1A1A'
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 10: FINAL MESSAGE */}
            {step === 10 && (
              <div>
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
                  Step 10
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 300, marginBottom: '0.5rem' }}>Final Notes & Considerations</h2>
                <p style={{ fontSize: '0.85rem', color: '#6B6B6B', marginBottom: '1.5rem' }}>
                  Is there anything else we should know about your business, past software attempts, or specific operational requirements?
                </p>

                <div className="form-group">
                  <textarea
                    rows={6}
                    placeholder="Any specific hardware, third-party services, or deadlines..."
                    value={formData.additionalNotes}
                    onChange={(e) => handleChange('additionalNotes', e.target.value)}
                  />
                </div>

                {errors.submit && (
                  <div style={{ padding: '12px', background: 'rgba(239,68,68,0.1)', color: '#DC2626', borderRadius: '6px', fontSize: '0.8rem', marginBottom: '16px' }}>
                    {errors.submit}
                  </div>
                )}
              </div>
            )}

            {/* Navigation Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(26,26,26,0.06)' }}>
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="btn btn--secondary"
                  style={{ padding: '12px 24px' }}
                >
                  ← BACK
                </button>
              ) : (
                <div></div>
              )}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn--primary"
                  style={{ padding: '12px 28px' }}
                >
                  CONTINUE →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="btn btn--primary"
                  style={{ padding: '14px 34px', background: '#7A2D3A' }}
                >
                  {isSubmitting ? 'TRANSMITTING INQUIRY...' : 'SEND PROJECT REQUEST →'}
                </button>
              )}
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};
