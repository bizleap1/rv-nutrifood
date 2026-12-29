import React from 'react';
import Hero from '../components/Hero';
import ShopByBenefit from '../components/ShopByBenefit';
import FeatureSection from '../components/FeatureSection';
import BenefitBanner from '../components/BenefitBanner';
import ProductList from '../components/ProductList';
import CommitmentSection from '../components/CommitmentSection';
// Preserved for post-launch use:
// import ClinicalReviews from '../components/ClinicalReviews';

const Home = () => {
  return (
    <main>
      <Hero />
      <ProductList />
      <ShopByBenefit />
      <BenefitBanner />
      <FeatureSection />
      <CommitmentSection />
    </main>
  );
};

export default Home;
