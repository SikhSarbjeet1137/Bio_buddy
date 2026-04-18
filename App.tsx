import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Chatbot from './components/Chatbot';
import DoctorsSection from './components/DoctorsSection';
import DietPlanner from './components/DietPlanner';
import JoinUsSection from './components/JoinUsSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'bg-gray-900' : 'bg-white'
      }`}
    >
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero darkMode={darkMode} />

      <div id="chat-section">
        <Chatbot darkMode={darkMode} />
      </div>

      <div id="doctors-section">
        <DoctorsSection darkMode={darkMode} />
      </div>

      <DietPlanner darkMode={darkMode} />
      <JoinUsSection darkMode={darkMode} />
      <Contact darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;
