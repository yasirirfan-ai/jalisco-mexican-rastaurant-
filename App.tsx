
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import ContactInfo from './components/ContactInfo';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Menu />
        <Gallery />
        <Reviews />
        <ContactInfo />
      </main>
      <Footer />
    </div>
  );
};

export default App;
