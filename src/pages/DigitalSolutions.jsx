import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const DIGITAL_SOLUTIONS_DATA = {
  seo: {
    logo: '/images/seo-logo.png',
    title: 'SEO',
    content: [
      { heading: 'Keyword Research', description: 'Unlock your business potential with high-volume, low-competition keywords.' },
      { heading: 'On-Page SEO', description: 'Optimize your website content and structure for higher search rankings.' },
      { heading: 'Technical SEO', description: 'Ensure your site is fast, secure, and mobile-friendly for a flawless user experience.' },
      { heading: 'Content Strategy', description: 'Create engaging and valuable content that drives organic traffic.' },
      { heading: 'Link Building', description: 'Build high-quality backlinks to boost your site’s authority and credibility.' },
      { heading: 'Local SEO', description: 'Target local customers and dominate search results in your area.' },
    ],
  },
  'gmb-listing': {
    logo: '/images/gmb-logo.png',
    title: 'GMB Listing',
    content: [
      { heading: 'Profile Optimization', description: 'Create and optimize your Google Business Profile to attract local customers.' },
      { heading: 'Review Management', description: 'Proactively manage customer reviews to build trust and improve your reputation.' },
      { heading: 'Post Management', description: 'Regularly post updates, offers, and events to keep your audience engaged.' },
      { heading: 'Photo & Video Uploads', description: 'Showcase your business with professional photos and videos.' },
    ],
  },
  'facebook-ads': {
    logo: '/images/facebook-ads-logo.png',
    title: 'Facebook Ads',
    content: [
      { heading: 'Targeted Campaigns', description: 'Reach your ideal audience with precise demographic and interest targeting.' },
      { heading: 'Ad Creative Design', description: 'Craft compelling ad visuals and copy that convert clicks into customers.' },
      { heading: 'Retargeting Strategy', description: 'Bring back visitors who have shown interest in your products or services.' },
      { heading: 'Performance Tracking', description: 'Monitor key metrics to optimize campaigns and maximize ROI.' },
    ],
  },
  'review-management': {
    logo: '/images/review-management-logo.png',
    title: 'Review Management',
    content: [
      { heading: 'Automated Review Requests', description: 'Systematically ask happy customers for positive reviews.' },
      { heading: 'Negative Review Handling', description: 'Respond to negative feedback professionally and promptly.' },
      { heading: 'Reputation Monitoring', description: 'Track your online reputation across multiple platforms in real-time.' },
    ],
  },
  'social-media-marketing': {
    logo: '/images/smm-logo.png',
    title: 'Social Media Marketing',
    content: [
      { heading: 'Strategy Development', description: 'Develop a comprehensive social media strategy tailored to your brand.' },
      { heading: 'Content Creation', description: 'Produce engaging content for platforms like Instagram, Twitter, and LinkedIn.' },
      { heading: 'Community Engagement', description: 'Build a loyal community by interacting with your followers.' },
      { heading: 'Social Listening', description: 'Monitor conversations to understand your audience and industry trends.' },
    ],
  },
  'whatsapp-marketing': {
    logo: '/images/whatsapp-logo.png',
    title: 'WhatsApp Marketing',
    content: [
      { heading: 'Bulk Messaging', description: 'Send promotional messages and updates to a large contact list at once.' },
      { heading: 'Automated Responses', description: 'Set up chatbots to handle common customer queries 24/7.' },
      { heading: 'Customer Support', description: 'Provide instant, personalized support to your customers.' },
    ],
  },
  'website-development': {
    logo: '/images/website-logo.png',
    title: 'Website Development',
    content: [
      { heading: 'Custom Design', description: 'Build a unique website that reflects your brand identity.' },
      { heading: 'Responsive Design', description: 'Ensure your website looks great and works perfectly on all devices.' },
      { heading: 'E-commerce Integration', description: 'Add a secure online store to your website to sell products.' },
    ],
  },
};

const DigitalSolutions = () => {
  const [activeService, setActiveService] = useState('seo');
  const contentToDisplay = DIGITAL_SOLUTIONS_DATA[activeService];

  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[950px] bg-white rounded-lg shadow-xl p-8 flex border border-gray-200" style={{ transform: 'translate(-50%, 15px)' }}>
      {/* Left Sidebar for Services */}
      <aside className="w-1/4 pr-8">
        <ul className="space-y-2">
          {Object.keys(DIGITAL_SOLUTIONS_DATA).map((serviceKey) => (
            <li
              key={serviceKey}
              className={`p-3 rounded-lg transition-all duration-200 cursor-pointer text-sm font-semibold ${
                activeService === serviceKey ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-gray-700 hover:bg-gray-100'
              }`}
              onMouseEnter={() => setActiveService(serviceKey)}
            >
              <Link to={`/digital/${serviceKey}`} className="flex items-center gap-3">
                <img 
                  src={DIGITAL_SOLUTIONS_DATA[serviceKey].logo} 
                  alt={`${DIGITAL_SOLUTIONS_DATA[serviceKey].title} logo`} 
                  className="h-5 w-5"
                />
                <span>{DIGITAL_SOLUTIONS_DATA[serviceKey].title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Right Content Area */}
      <main className="flex-1 pl-8 border-l border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 capitalize mb-6">{contentToDisplay.title}</h2>
        <div className="grid grid-cols-2 gap-x-10 gap-y-8">
          {contentToDisplay.content.map((section, index) => (
            <div key={index} className="flex flex-col gap-1">
              <h3 className="text-xl font-bold text-gray-700">{section.heading}</h3>
              <p className="text-sm text-gray-500">{section.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DigitalSolutions;