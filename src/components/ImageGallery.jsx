// src/components/ImageGallery.jsx
import React, { useState, useCallback, useRef, useMemo } from 'react';
import Card from './Card';
import { RefreshCcw, Maximize, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const ImageGallery = () => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fileInputRef = useRef(null);
  const MAX_VISIBLE_IMAGES = 3; 
  const IMAGE_GAP_TAILWIND = '1rem'; 

  
  const handleAddImageClick = () => {
    fileInputRef.current.click();
  };

  // Jab user file select karta hai
  const handleFileChange = useCallback((event) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      
      reader.onloadend = () => {
        const newImageUrl = reader.result;
        setImages(prevImages => [...prevImages, newImageUrl]);
        
       
        if (images.length >= MAX_VISIBLE_IMAGES) {
            
             setCurrentIndex(images.length - MAX_VISIBLE_IMAGES + 1);
        } else {
             
             setCurrentIndex(0);
        }
      };
      
      reader.readAsDataURL(file);
    }
    event.target.value = null; 
  }, [images.length]);

  const handlePrev = useCallback(() => {
    if (images.length <= MAX_VISIBLE_IMAGES) return;
   
    setCurrentIndex(prevIndex => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    if (images.length <= MAX_VISIBLE_IMAGES) return;

    setCurrentIndex(prevIndex => (prevIndex + 1) % images.length);
  }, [images.length]);

  const totalImages = images.length;
  const isNavDisabled = totalImages <= MAX_VISIBLE_IMAGES;

  
  const transformValue = useMemo(() => {
    if (totalImages <= MAX_VISIBLE_IMAGES) {
      return 'translateX(0)';
    }
    
    return `translateX(calc(-${currentIndex} * (100% / ${MAX_VISIBLE_IMAGES} + ${IMAGE_GAP_TAILWIND})))`;
  }, [currentIndex, totalImages]);


  return (
    <Card className="flex flex-col">
      
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*"
        style={{ display: 'none' }} 
      />
      
     
      <div className="flex justify-between items-center mb-4">
        <div className="flex space-x-3 text-gray-400">
          <RefreshCcw className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
          <Maximize className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
        </div>
        
        <h2 className="text-lg font-bold text-white bg-gray-900 px-5 py-2 rounded-full shadow-md">
          Gallery
        </h2>
        
        <div className="flex space-x-4 items-center">
          <button
            onClick={handleAddImageClick}
            className="flex items-center space-x-2 px-3 py-1 bg-gray-700 text-white text-sm font-semibold rounded-full hover:bg-gray-600 transition-colors shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>ADD IMAGE</span>
          </button>

          {/* Navigation Arrows */}
          <div className="flex space-x-2 text-white">
            <button
              onClick={handlePrev}
              disabled={isNavDisabled}
              className={`p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors shadow-md 
                ${isNavDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={isNavDisabled}
              className={`p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors shadow-md 
                ${isNavDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      
      {totalImages > 0 ? (
       
        <div className="overflow-hidden flex-grow">
         
          <div 
            className="flex h-full transition-transform duration-500 ease-in-out"
            style={{ 
             
              width: totalImages > MAX_VISIBLE_IMAGES 
                ? `calc(${totalImages} * (100% / ${MAX_VISIBLE_IMAGES} + ${IMAGE_GAP_TAILWIND}))` 
                : '100%',
              
              
              transform: transformValue, 
              
              
              gap: IMAGE_GAP_TAILWIND 
            }}
          >
            
            {images.map((src, index) => (
              <div 
                key={index} 
                className="rounded-xl overflow-hidden shadow-xl" 
                
                style={{ 
                  flexShrink: 0,
                  flexBasis: totalImages <= MAX_VISIBLE_IMAGES 
                    ? `calc(100% / ${totalImages} - ${IMAGE_GAP_TAILWIND})` 
                    : `calc(100% / ${MAX_VISIBLE_IMAGES} - ${IMAGE_GAP_TAILWIND})` 
                }}
              >
                <img
                  src={src}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
       
        <div 
          className="flex items-center justify-center flex-grow text-gray-500 text-lg border-2 border-dashed border-gray-700 rounded-xl cursor-pointer hover:border-gray-500 transition-colors"
          onClick={handleAddImageClick}
        >
          <Plus className="w-6 h-6 mr-2" />
          <p>Click to Add Images</p>
        </div>
      )}
    </Card>
  );
};

export default ImageGallery;
