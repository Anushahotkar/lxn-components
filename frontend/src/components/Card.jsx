import React from 'react';
const Card = ({ children, className = '' }) => (
  <div className={`bg-white dark:bg-cardDark rounded-xl shadow-md dark:shadow-lg overflow-hidden transition-all duration-300 ${className}`}>
    {children}
  </div>
);

export default Card;
