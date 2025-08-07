import React from 'react';
import Layout from '../components/Layout';
import FeatureCard from '../components/FeatureCard';
import '../assets/styles/home.css';

const features = [
  { title: 'FIR Filing', description: 'File FIRs step-by-step with media and location' },
  { title: 'Track FIR Status', description: 'View live status and timeline of your FIR' },
  { title: 'Legal Help (AI)', description: 'Get smart legal suggestions based on incident' },
  { title: 'Nearby Police Station', description: 'Find and connect with police near you' },
  { title: 'Panic SOS Trigger', description: 'Emergency alert using volume or shake' },
  { title: 'Digital Locker', description: 'Securely store and access media proof' },
  { title: 'Know Your Rights', description: 'Legal education in simple language' },
  { title: 'Multi-language Support', description: 'Use site in your preferred language' }
];

const Home = () => {
  return (
    <Layout>
      <main className="main-content">
        <section className="hero">
          <h1>Welcome to LawLens</h1>
          <p>Empowering citizens with easy legal access and FIR filing support</p>
        </section>

        <section className="features" id="features">
          {features.map((feat, index) => (
            <FeatureCard key={index} title={feat.title} description={feat.description} />
          ))}
        </section>
      </main>
    </Layout>
  );
};

export default Home;
