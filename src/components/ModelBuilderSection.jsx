import React, { useMemo, useState } from 'react';

const STATE_ORDER = ['Active', 'Optional', 'Disabled'];

const INITIAL_LAYERS = [
  {
    title: 'Funding Layer',
    modules: [
      { id: 'insurance', label: 'Insurance', status: 'Active' },
      { id: 'wallet-pool', label: 'Wallet Pool', status: 'Active' },
      { id: 'self-funded', label: 'Self-Funded', status: 'Disabled' },
      { id: 'hybrid-funding', label: 'Hybrid Funding', status: 'Optional' },
    ],
  },
  {
    title: 'Care Layer',
    modules: [
      { id: 'ipd', label: 'IPD Coverage', status: 'Active' },
      { id: 'opd', label: 'OPD Benefits', status: 'Optional' },
      { id: 'telemedicine', label: 'Telemedicine', status: 'Active' },
      { id: 'labs', label: 'Lab Diagnostics', status: 'Disabled' },
      { id: 'pharmacy', label: 'Pharmacy Access', status: 'Active' },
      { id: 'preventive', label: 'Preventive Care', status: 'Active' },
      { id: 'checkups', label: 'Health Checkups', status: 'Active' },
    ],
  },
  {
    title: 'Control Layer',
    modules: [
      { id: 'claims-gov', label: 'Claims Governance', status: 'Active' },
      { id: 'reimb-track', label: 'Reimbursement Tracking', status: 'Optional' },
      { id: 'ai-guidance', label: 'AI Guidance', status: 'Optional' },
      { id: 'employer-portal', label: 'Employer Portal', status: 'Active' },
      { id: 'employee-app', label: 'Employee App', status: 'Active' },
      { id: 'pos-access', label: 'POS Access', status: 'Active' },
      { id: 'health-credit', label: 'Health Credit', status: 'Disabled' },
    ],
  },
];

export default function ModelBuilderSection() {
  const [layers, setLayers] = useState(INITIAL_LAYERS);

  const activeCount = useMemo(() => {
    return layers.reduce((total, layer) => {
      const layerActive = layer.modules.filter((m) => m.status === 'Active').length;
      return total + layerActive;
    }, 0);
  }, [layers]);

  function cycleModule(layerIndex, moduleId) {
    setLayers((prev) =>
      prev.map((layer, lIdx) => {
        if (lIdx !== layerIndex) return layer;
        return {
          ...layer,
          modules: layer.modules.map((mod) => {
            if (mod.id !== moduleId) return mod;
            const nextIndex = (STATE_ORDER.indexOf(mod.status) + 1) % STATE_ORDER.length;
            return { ...mod, status: STATE_ORDER[nextIndex] };
          }),
        };
      })
    );
  }

  return (
    <section className="plate alt" id="model-builder">
      <div className="wrap model">
        <div className="stack">
          <p className="small-text">WHAT THIS ENABLES</p>
          <h2>Design Your Healthcare Model</h2>
          <p className="hero-para2">
            You don’t need to fit into a predefined plan.
            <br />
            You define how your healthcare system works.
          </p>
          <p className="hero-description">
            Add what you need. Remove what you don’t. Scale as your organization grows. You choose the
            structure. You control the cost.
          </p>
          <p className="hero-description">
            From insurance to wallet-based pools, from reimbursement governance to preventive care and
            health credit, everything operates within one system.
          </p>
          <div>
            <a className="btn register-btn" href="/calculator-quick">
              Design Your Benefit Plan
            </a>
          </div>
          <p className="closer" style={{ marginTop: '14px', fontSize: 'clamp(17px,1.6vw,23px)' }}>
            Your healthcare model should adapt to your business. Not the other way around.
          </p>
        </div>

        <div className="device" id="modelDevice">
          <div className="device-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="ui mb" id="modelBuilder">
            <div className="mb-top">
              <div>
                <h3>Healthcare Model Builder</h3>
                <p>Configure funding, care, access, and control in one system</p>
              </div>
              <div className="mb-tags">
                <span>Model Draft Saved</span>
                <span>Enterprise Plan</span>
              </div>
            </div>

            <div className="mb-body">
              <div className="mb-grid">
                {layers.map((layer, layerIndex) => (
                  <div className="mb-layer" key={layer.title}>
                    <b>{layer.title}</b>
                    <div className="mb-mods">
                      {layer.modules.map((mod) => (
                        <button
                          key={mod.id}
                          type="button"
                          className="mod"
                          data-s={mod.status}
                          aria-label={`${mod.label}, ${mod.status}`}
                          onClick={() => cycleModule(layerIndex, mod.id)}
                        >
                          <span>{mod.label}</span>
                          <em>{mod.status}</em>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-side">
                <div className="mb-card">
                  <h4>Plan Summary</h4>
                  <ul>
                    <li>
                      <span className="num-flip" id="mbCount">
                        {activeCount}
                      </span>{' '}
                      Modules Active
                    </li>
                    <li>1,248 Employees Covered</li>
                    <li>Cashless Network Enabled</li>
                    <li>Claims Administration Active</li>
                    <li>Preventive Care Included</li>
                  </ul>
                </div>
                <div className="mb-card">
                  <h4>Cost &amp; Structure</h4>
                  <p>
                    Estimated Monthly Cost:
                    <br />
                    Flexible by module selection,
                    <br />
                    Built for scale,
                    <br />
                    Controlled through one system
                  </p>
                  <div className="mb-ready">Custom Model Ready</div>
                </div>
                <div className="mb-card">
                  <h4>What This Model Includes</h4>
                  <ul>
                    <li>Benefits Administration</li>
                    <li>Provider Access</li>
                    <li>Wallet Logic</li>
                    <li>Claims Visibility</li>
                    <li>AI Support</li>
                    <li>Employee Experience</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
