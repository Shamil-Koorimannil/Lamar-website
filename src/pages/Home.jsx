import React from 'react';
import ProductCarouselHero from '../components/ProductCarouselHero';
import GSAPScrollSection from '../components/GSAPScrollSection';
import ContactCta from '../components/ContactCta';
import FeaturesSection from '../components/FeaturesSection';
import ProductGrid from '../components/ProductGrid';
import ReviewSection from '../components/ReviewSection';
import AboutBrand from '../components/AboutBrand';
import ShopsGallery from '../components/ShopsGallery';
import BrandsMarquee from '../components/BrandsMarquee';
import Seo from '../components/Seo';

const Home = () => (
  <main>
    <Seo
      path="/"
      description="Lamar Home Gallery, Tirurkad, Perinthalmanna: premium tiles and sanitary ware showroom. H & R Johnson tiles, wash basins, closets, showers, bath tubs and jacuzzis. Rated 4.8★ on Google. Open Mon–Sat 9 AM–7:30 PM."
      keywords="tile shop Perinthalmanna, sanitary ware Perinthalmanna, tiles showroom Malappuram, Johnson tiles Kerala, bathroom fittings Perinthalmanna, wash basin shop, Lamar Home Gallery, Lamar tiles, tiles Angadipuram, tiles Tirurkad"
    />
    <ProductCarouselHero />
    <AboutBrand />
    <BrandsMarquee />
    <FeaturesSection />
    <GSAPScrollSection />
    <ProductGrid />
    <ShopsGallery />
    <ReviewSection />
    <ContactCta />
  </main>
);

export default Home;
