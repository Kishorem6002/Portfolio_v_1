import React from 'react';
import Navbar from '../components/navbar/Navbar';
import Hero from '../components/hero/Hero';
import About from '../components/about/About';
import Projects from '../components/projects/Projects';
import Certificates from '../components/certificates/Certificates';
import TechJourney from '../components/techjourney/TechJourney';
import CodingProfiles from '../components/codingprofiles/CodingProfiles';
import Contact from '../components/contact/Contact';
import Footer from '../components/footer/Footer';

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Certificates />
      <TechJourney />
      <CodingProfiles />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
