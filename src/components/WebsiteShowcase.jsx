import React from 'react';

export const WebsiteShowcase = () => {
  const sites = [
    {
      title: 'Business Architecture Website',
      type: 'Professional Advisory',
      mockClass: 'business',
      desc: 'Minimal editorial layout with strategic consultation booking funnel and partner profiles.'
    },
    {
      title: 'Service & Advisory Portal',
      type: 'Immigration & Legal Services',
      mockClass: 'service',
      desc: 'Multi-service client intake matrix, case tracking status lookups, and clear document checklists.'
    },
    {
      title: 'Direct-to-Consumer Flagship',
      type: 'Modern E-Commerce Store',
      mockClass: 'ecom',
      desc: 'High-speed headless catalog with sub-second product filtering and instantaneous bag checkout.'
    },
    {
      title: 'Enterprise Corporate Platform',
      type: 'Global Corporate Website',
      mockClass: 'corporate',
      desc: 'Authoritative brand presentation with investor relations, governance reports, and media center.'
    }
  ];

  return (
    <div className="websites-showcase">
      {sites.map((site, index) => (
        <div key={index} className="website-card">
          <div className="website-preview">
            <div className={`website-mock website-mock--${site.mockClass}`}>
              <div className="wmock-header">
                <span className="wmock-logo">{site.type.split(' ')[0].toUpperCase()}</span>
                <div className="wmock-nav">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>

              {site.mockClass === 'business' && (
                <div className="wmock-hero">
                  <div className="wmock-hero-text"></div>
                  <div className="wmock-hero-text wmock-hero-text--short"></div>
                  <div className="wmock-btn"></div>
                </div>
              )}

              {site.mockClass === 'service' && (
                <div className="wmock-grid">
                  <div className="wmock-card"></div>
                  <div className="wmock-card"></div>
                  <div className="wmock-card"></div>
                </div>
              )}

              {site.mockClass === 'ecom' && (
                <div className="wmock-products">
                  <div className="wmock-product">
                    <div className="wmock-product-img"></div>
                    <div className="wmock-product-text"></div>
                  </div>
                  <div className="wmock-product">
                    <div className="wmock-product-img"></div>
                    <div className="wmock-product-text"></div>
                  </div>
                  <div className="wmock-product">
                    <div className="wmock-product-img"></div>
                    <div className="wmock-product-text"></div>
                  </div>
                </div>
              )}

              {site.mockClass === 'corporate' && (
                <div className="wmock-sections">
                  <div className="wmock-section"></div>
                  <div className="wmock-section wmock-section--dark"></div>
                </div>
              )}
            </div>
          </div>
          <h4 className="website-type" style={{ marginBottom: '4px' }}>{site.title}</h4>
          <p style={{ fontSize: '0.72rem', color: '#6B6B6B', textAlign: 'center', maxWidth: '320px', margin: '0 auto', fontWeight: 300 }}>
            {site.desc}
          </p>
        </div>
      ))}
    </div>
  );
};
