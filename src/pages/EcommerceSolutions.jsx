import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaAmazon,  FaShoppingBag, FaStore, FaEbay, FaEtsy } from "react-icons/fa";


const ECOMMERCE_SOLUTIONS_DATA = {
  amazon: {
     // Add logo paths
     icon: <FaAmazon className="text-xl text-orange-600" />,
     logo: "/images/amazongLogo.png",
     
    content: [
      { heading: 'Account Management', description: 'Showcase your business with a stunning, professional online presence.' },
      { heading: 'Listing and Cataloging', description: '100% of successful brands use business phone numbers to significantly enhance their growth potential.' },
      { heading: 'Advertising', description: 'Boost Your Business with Effective Review Management.' },
      { heading: 'Brand Store', description: 'Running a business can be incredibly demanding, leaving little time for consistent brand promotion.' },
      { heading: 'A+ Listing', description: 'We offer the expertise of a dedicated account manager for your business.' },
      { heading: 'Glowroad Account Management Services', description: '' },
    ],
  },
  flipkart: {
    //  icon: "/images/flipkarIcon.png",
    logo: "/images/flipkartLogo.svg",
    content: [
      { heading: 'Flipkart Account Management', description: 'Expert management services to optimize your presence on Flipkart.' },
      { heading: 'Brand Store', description: 'Create a unique brand identity and drive customer loyalty on Flipkart.' },
      { heading: 'Listing and Cataloging', description: 'Efficiently manage product listings and catalogs for high visibility.' },
      { heading: 'Advertising', description: 'Maximize your reach and sales with targeted Flipkart advertising campaigns.' },
    ],
  },
  jiomart: {
     icon: <FaStore className="text-xl text-indigo-600" />,
     logo: "/images/jiomartLogo.webp",
    content: [
      { heading: 'Jiomart Onboarding', description: 'Get your business set up and running smoothly on Jiomart.' },
      { heading: 'Product Listing', description: 'Detailed and accurate product listings for higher search rankings.' },
      { heading: 'Sales Growth', description: 'Strategies to increase your sales and market share on Jiomart.' },
    ],
  },
  meesho: {
    icon: <FaShoppingBag className="text-xl text-pink-600" />,
    logo: "/images/MeeshoLogo.png",
    content: [
      { heading: 'Meesho Seller Solutions', description: 'End-to-end solutions for new and existing Meesho sellers.' },
      { heading: 'Catalog Management', description: 'Streamline your catalog management for better performance.' },
      { heading: 'Promotions', description: 'Leverage Meesho promotions to boost your product visibility.' },
    ],
  },
  ebay: {
   icon: <FaEbay className="text-xl text-red-600" />,
   logo: "/images/ebayLogo.png",
    content: [
      { heading: 'Ebay Account Setup', description: 'From account creation to first sale, we guide you on Ebay.' },
      { heading: 'Listing Optimization', description: 'Optimize your listings to attract more buyers globally.' },
      { heading: 'Customer Support', description: 'Manage customer queries and feedback professionally.' },
    ],
  },
  etsy: {
    icon: <FaEtsy className="text-xl text-orange-500" />,
    logo: "/images/etsyLogo.svg",
    content: [
      { heading: 'Etsy Shop Management', description: 'Focus on your craft while we handle the business side of your Etsy shop.' },
      { heading: 'Listing Photography', description: 'High-quality product photography to make your listings stand out.' },
      { heading: 'SEO for Etsy', description: 'Improve your search rankings on Etsy to reach more customers.' },
    ],
  },
  'free tools': {
    icon: <FaStore className="text-xl text-gray-600" />,
    content: [
      { heading: 'Tools for Success', description: 'Access a suite of free tools to help you manage your ecommerce business more effectively.' },
      { heading: 'Keyword Planner', description: 'Find the best keywords for your product listings.' },
      { heading: 'Profit Calculator', description: 'Calculate your profit margins for different products and platforms.' },
    ],
  },
};

const EcommerceSolutions = () => {
  const [activePlatform, setActivePlatform] = useState('amazon');
  const contentToDisplay = ECOMMERCE_SOLUTIONS_DATA[activePlatform];

  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[950px] bg-white rounded-lg shadow-xl p-8 flex border border-gray-200" style={{ transform: 'translate(-50%, 15px)' }}>
      {/* Left Sidebar for Platforms */}
      <aside className="w-1/4 pr-8">
        <ul className="space-y-2">
          {Object.keys(ECOMMERCE_SOLUTIONS_DATA).map((platformKey) => (
            <li
              key={platformKey}
              className={`p-3 rounded-lg transition-all duration-200 cursor-pointer text-sm font-semibold ${
                activePlatform === platformKey ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-gray-700 hover:bg-gray-100'
              }`}
              onMouseEnter={() => setActivePlatform(platformKey)}
            >
              <Link to={`/ecommerce/${platformKey}`} className="flex items-center gap-3">
  {ECOMMERCE_SOLUTIONS_DATA[platformKey].icon}
  <span>
    {platformKey.split(' ').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')}
  </span>
</Link>
            </li>
          ))}
        </ul>
      </aside>

    <main className="flex-1 pl-8 border-l border-gray-200">
      <div className="flex justify-center mb-5 mt-0">
  {/* Dynamically logo render */}
  {contentToDisplay.logo && (
    <img 
      src={contentToDisplay.logo} 
      alt={activePlatform} 
      className="w-40 h-15 object-contain"
    />
  )}
</div>

  <div className="grid grid-cols-2 gap-x-10 gap-y-8">
  {contentToDisplay.content.map((section, index) => (
    <div key={index} className="flex flex-col gap-2 text-center">
      {/* Heading */}
      <h3 className="text-xl font-bold text-gray-900 font-sans">
        {section.heading}
      </h3>

      {/* Description */}
      <p className="text-sm font-normal text-gray-600 font-sans leading-relaxed">
        {section.description}
      </p>
    </div>
  ))}
</div>


</main>


    </div>
  );
};

export default EcommerceSolutions;