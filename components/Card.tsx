import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => {
  return (
    <div {...props} className={`bg-background-light border border-background-lighter rounded-lg shadow-sm ${className}`}>
      {children}
    </div>
  );
};

export default Card;