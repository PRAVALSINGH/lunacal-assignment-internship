// src/components/ProfileCard.jsx
import React, { useState } from 'react';
import Card from './Card';
import { RefreshCcw, Maximize } from 'lucide-react';

const tabs = [
  { id: 'about', label: 'About Me' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'recommended', label: 'Recommended' },
];

const ProfileCard = () => {
  const [activeTab, setActiveTab] = useState('about');

  const renderContent = () => {
    // Placeholder content for the tabs
    const baseText = "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now. I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years. My wife Tiffany and my 4-year-old twin daughters—Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM. This is a placeholder text to fill out the content area and demonstrate scrolling if the text is longer. ";

    switch (activeTab) {
      case 'about':
        return baseText + "This part belongs to the About Me tab. I love hiking and coding on the weekends.";
      case 'experiences':
        return baseText + "This part belongs to the Experiences tab. Prior to Salesforce, I worked at Google for 5 years as a Marketing Manager.";
      case 'recommended':
        return baseText + "This part belongs to the Recommended tab. I highly recommend checking out 'The Martian' book and the local Santa Carla bakery.";
      default:
        return baseText;
    }
  };

  return (
    <Card className="flex flex-col">
      {/* Header & Controls */}
      <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-3">
        {/* Left Icons */}
        <div className="flex space-x-3 text-gray-400">
          <RefreshCcw className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
          <Maximize className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
        </div>
        
        {/* Tabs Navigation */}
        <div className="flex space-x-1 p-1 bg-gray-900 rounded-full shadow-inner">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200
                ${activeTab === tab.id
                  ? 'bg-gray-700 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Spacer */}
        <div className="w-10"></div>
      </div>

      {/* Content Area */}
      <div className="flex-grow overflow-y-auto text-gray-300 leading-relaxed custom-scrollbar text-sm">
        <p>{renderContent()}</p>
      </div>

    </Card>
  );
};

export default ProfileCard;