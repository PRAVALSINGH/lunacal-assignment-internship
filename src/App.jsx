// src/App.jsx
import React, { useEffect } from 'react';
import ProfileCard from './components/ProfileCard';
import ImageGallery from './components/ImageGallery';

const App = () => {
  // Set dark background and Inter font globally
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.style.backgroundColor = '#18181B'; // Dark background color
  }, []);

  return (
    // Main container setup
    <div className="min-h-screen bg-zinc-900 text-white font-inter p-6 lg:p-12 flex justify-center">
     
      <script src="https://cdn.tailwindcss.com"></script>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
        .font-inter { font-family: 'Inter', sans-serif; }
        /* Custom Scrollbar hide for content area */
        .custom-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
      
  
      <div className="w-full max-w-5xl flex flex-col space-y-6" style={{ height: '90vh' }}>
          
          
          <div className="h-1/2 min-h-[300px]">
            <ProfileCard />
          </div>

         
          <div className="h-1/2 min-h-[300px]">
            <ImageGallery />
          </div>

      </div>
    </div>
  );
};

export default App;
