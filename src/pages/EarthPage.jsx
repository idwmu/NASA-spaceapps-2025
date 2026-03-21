import React from 'react';
import EarthView from '../components/EarthView';

const EarthPage = () => {
  return (
    <div className="star-background" style={{
      minHeight: "100vh",
      position: "relative"
    }}>
      <EarthView />
    </div>
  );
};

export default EarthPage;
