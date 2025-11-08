import React from 'react';

const BackgroundPatterns = () => {
  return (
    <>
      <div className="absolute top-0 left-0 w-64 h-64 bg-peach-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-60"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-peach-100 rounded-full translate-x-1/2 translate-y-1/2 opacity-60"></div>
      <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-peach-200 rounded-full opacity-40"></div>
      <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-peach-200 rounded-full opacity-40"></div>
    </>
  );
};

export default BackgroundPatterns;