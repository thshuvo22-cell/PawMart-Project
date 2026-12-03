import React from 'react';
import './Home.css';
import Slider from '../compunents/Slider';
import PopularSection from '../compunents/PopularSection';
import ExpartSection from '../compunents/ExpartSection';
import TipsSection from '../compunents/TipsSection';
import Features from '../compunents/Features';
import Services from '../compunents/Service';
import Categories from '../compunents/Categories';
import Highlights from '../compunents/Highlights';
import Testimonials from './Testimonials';
import Newsletter from '../compunents/Newsletter';
import FAQ from '../compunents/FAQ';
import CTA from '../compunents/CTA';

const Home = () => {
  return (
    <main className="pm-home-page">
      <Slider />
      <PopularSection />
      <TipsSection />
      <ExpartSection />
      <Features />
      <Services />
      <Categories />
      <Highlights />
      <Testimonials />
      <Newsletter />
      <FAQ />
      <CTA />
    </main>
  );
};

export default Home;
