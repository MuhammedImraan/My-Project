import './App.css';
import { useState } from 'react';
import ProductDisplay from './components/ProductDisplay';
import Header from './components/Header';

function App() {
  const [headerCount, setHeaderCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false); // popup state lifted to App.js
  const [display, setDisplay] = useState("all"); 

  return (
    <div className="App">
      <Header 
        headerCount={headerCount} 
        onCartClick={() => setShowPopup(true)}  // opens popup
        send={(category) => setDisplay(category)}  
      />

      <ProductDisplay 
        headerCount={(count) => setHeaderCount(count)} 
        display={display} 
        showPopup={showPopup}      // pass down state
        setShowPopup={setShowPopup} // pass down setter
      />
    </div>
  );
}

export default App;
