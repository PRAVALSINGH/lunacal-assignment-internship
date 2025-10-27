// src/components/Card.jsx
import React from 'react';


const Card = ({ children, className = '' }) => {
  return (
    <div className={`p-5 rounded-2xl bg-gray-800 shadow-2xl transition-all h-full ${className}`}>
      {children}
    </div>
  );
};

export default Card;
