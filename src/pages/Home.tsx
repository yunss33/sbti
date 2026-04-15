import React from 'react';
import Hero from '../components/home/Hero';
import Introduction from '../components/home/Introduction';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Introduction />
    </div>
  );
};

export default Home;