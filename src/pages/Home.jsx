import React from 'react';
import ProductCarouselHero from '../components/ProductCarouselHero';
import GSAPScrollSection from '../components/GSAPScrollSection';
import Franchise from '../components/Franchise';
import FeaturesSection from '../components/FeaturesSection';
import ProductGrid from '../components/ProductGrid';
import ReviewSection from '../components/ReviewSection';
import AboutBrand from '../components/AboutBrand';
import ShopsGallery from '../components/ShopsGallery';
import BrandsMarquee from '../components/BrandsMarquee';

const Home = () => {
  return (
    <main>
      <ProductCarouselHero />
      <AboutBrand />
      <BrandsMarquee />
      <FeaturesSection />
      <GSAPScrollSection />
      <ProductGrid />
      <ShopsGallery />
      <ReviewSection />
      <Franchise />
    </main>
  );
};

export default Home;
