import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import ImageSearchPage from "./pages/ImageSearchPage";
import EarthPage from "./pages/EarthPage";
import SolarSystem from "./components/SolarSystem";
import "./index.css";

function App() {
  const handleImageViewerToggle = (isOpen) => {
    // Handle image viewer state if needed
    console.log('Image viewer toggled:', isOpen);
  };

  return (
    <Router>
      <div className="App star-background" style={{ minHeight: "100vh" }}>
        <NavBar />
        <Routes>
          <Route 
            path="/" 
            element={<Home onImageViewerToggle={handleImageViewerToggle} />} 
          />
          <Route 
            path="/search" 
            element={<ImageSearchPage onImageViewerToggle={handleImageViewerToggle} />} 
          />
          <Route 
            path="/earth" 
            element={<EarthPage />} 
          />
          <Route 
            path="/solar-system" 
            element={<SolarSystem />} 
          />
        </Routes>
        
        {/* Footer */}
        <footer className="app-footer">
          <div className="footer-content">
            <p className="footer-text">
              © 2024 <span className="footer-highlight">BlueShift</span> 
              <span className="footer-divider">×</span> 
              <span className="footer-nasa">NASA Space Apps</span> 
              <span className="footer-divider">|</span> 
              Exploring the Universe Together
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
