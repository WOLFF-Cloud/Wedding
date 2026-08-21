import React from 'react';
import Hero from '../components/Hero';
import CountdownTimer from '../components/CountdownTimer';
import LoveStory from '../components/LoveStory';
import CoupleIntro from '../components/CoupleIntro';
import LoveBuiltToLast from '../components/LoveBuiltToLast';
import VIPGuests from '../components/VIPGuests';
import ShortGallery from '../components/ShortGallery';
import DressCodeCard from '../components/DressCodeCard';
import GiftSection from '../components/GiftSection';
import RSVPForm from '../components/RSVPForm';
import SideFloatingRing from '../components/SideFloatingRing';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container" style={{ position: 'relative', overflowX: 'hidden' }}>
      <Hero />
      <CountdownTimer />
      <SideFloatingRing side="left" top="30%" size={400} opacity={0.2} blur={4} />
      <CoupleIntro />
      <LoveStory />
      <SideFloatingRing side="right" top="65%" size={500} opacity={0.2} blur={6} />
      <LoveBuiltToLast />
      <ShortGallery />
      <VIPGuests />
      <DressCodeCard />
      <GiftSection />
      <RSVPForm />
    </div>
  );
};

export default Home;
