import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules } from '@fortawesome/free-solid-svg-icons';


const mainTabs = [
  'All · 1',
  'Articles · 1',
  'Blogs',
  'Podcasts',
  'Webinars',
  'Case Studies',
  'Reports',
  'Courses',
];

const topicTags = [
  'All Topics',
  'Executive Briefings',
  'Insurance Rail',
  'Self-Funded',
  'Wallet Pool',
  'Reimbursement',
  'Zero Budget',
  'Health Credit',
  'Wellness',
  'Technology',
  'Provider Network',
  'Company Updates',
];

const ResourceArticleSection = () => {
  const [activeTab, setActiveTab] = useState('All · 1');

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };


  const hasArticle = activeTab === 'All · 1' || activeTab === 'Articles · 1';

  return (
    <section className="plate">
      <div className="res-art-wrapper">
        {/* Top Row: Main Category Tabs */}
        <div className="res-art-tabs">
          {mainTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`res-art-tab ${activeTab === tab ? 'active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Filter */}
        <div className="res-art-topics-area">
          <span className="res-art-topic-label">FILTER BY TOPIC</span>
          <div className="res-art-topics">
            {topicTags.map((topic, index) => (
              <span
                key={topic}
                className={`res-art-topic-pill ${index === 0 ? 'active' : ''}`}
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Conditional  */}
        {hasArticle && (
          <div className="res-art-content">
            <p className="res-art-topic-label">1 resource · All Topics</p>

            <div className="res-art-card" onMouseMove={handleMouseMove}>
              
              <div className="res-art-icon">
                {/* Yahan apna Font Awesome icon daal dein */}
                <FontAwesomeIcon className='i3d' icon={faNewspaper} style={{color: "rgb(240, 240, 240)",}} />
              </div>

              {/* Right Side: Article Details */}
              <div className="res-art-body">
                <span className="small-text">ARTICLE · SEP 30, 2026</span>
                <h2>How to Reduce Corporate <br /> Healthcare Leakage</h2>
                <p className='hero-para2'>
                  A practical framework to identify and reduce healthcare spend
                  leakage in employer-funded models.
                </p>
                <a href="/" className="register-btn article-btn">
                  READ ARTICLE
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ResourceArticleSection;
