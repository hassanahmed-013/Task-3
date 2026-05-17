import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Screen1 from './screens/Screen1';
import Screen2 from './screens/Screen2';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('screen1');

  return (
    <div className="app-wrapper">
      <Header setCurrentScreen={setCurrentScreen} />
      
      {currentScreen === 'screen1' ? <Screen1 /> : <Screen2 />}
      
      <Footer />
    </div>
  );
}

export default App;
