
import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
}

const Section: React.FC<SectionProps> = ({ children, id, className = "", containerClassName = "" }) => {
  return (
    <section id={id} className={`py-16 md:py-24 relative px-4 ${className}`}>
      <div className={`max-w-7xl mx-auto ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
};

export default Section;
