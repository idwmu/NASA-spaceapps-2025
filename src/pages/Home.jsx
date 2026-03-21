import React, { useState, useCallback } from "react";
import ImageViewer from "../components/ImageViewer";

const Home = ({ onImageViewerToggle }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageData, setSelectedImageData] = useState(null);

  // Featured NASA images that users can explore
  const featuredImages = [
    {
      id: "hubble-1",
      title: "Hubble Deep Field",
      description: "The Hubble Space Telescope's deep field observation reveals thousands of galaxies in a tiny patch of sky, showing the universe's incredible depth and diversity.",
      imageUrl: "https://science.nasa.gov/wp-content/uploads/2023/09/hubble-sees-a-stellar-volcano.jpg",
      date: "2023-09-15",
      center: "NASA Hubble"
    },
    {
      id: "mars-rover-1", 
      title: "Mars Rover Panorama",
      description: "A stunning panoramic view of the Martian landscape captured by NASA's Perseverance rover, showing the red planet's unique terrain and geological features.",
      imageUrl: "https://science.nasa.gov/wp-content/uploads/2023/09/pia25969-web.jpg",
      date: "2023-08-20",
      center: "NASA JPL"
    },
    {
      id: "earth-1",
      title: "Earth from Space",
      description: "A breathtaking view of Earth from the International Space Station, showcasing our planet's beautiful blue atmosphere and swirling cloud formations.",
      imageUrl: "https://science.nasa.gov/wp-content/uploads/2023/09/51419289166-6027ea0e79-o-jpg.webp",
      date: "2023-07-10",
      center: "NASA ISS"
    },
    {
      id: "nebula-1",
      title: "Orion Nebula",
      description: "The magnificent Orion Nebula captured in stunning detail, revealing the birthplace of stars and the incredible beauty of cosmic gas and dust clouds.",
      imageUrl: "https://science.nasa.gov/wp-content/uploads/2023/09/53421903103-b2c892cf22-o-jpg.webp",
      date: "2023-06-25",
      center: "NASA Hubble"
    },
    {
      id: "saturn-1",
      title: "Saturn's Rings",
      description: "A detailed view of Saturn's magnificent ring system, captured by the Cassini spacecraft, showing the intricate structure and beauty of these icy rings.",
      imageUrl: "https://science.nasa.gov/wp-content/uploads/2023/09/pia21923-saturn-eclipse-mosaic-1600.jpg",
      date: "2023-05-30",
      center: "NASA Cassini"
    },
    {
      id: "jupiter-1",
      title: "Jupiter's Great Red Spot",
      description: "Jupiter's iconic Great Red Spot, a massive storm larger than Earth, captured in incredible detail showing the swirling atmospheric dynamics.",
      imageUrl: "https://science.nasa.gov/wp-content/uploads/2023/09/jupiter-marble-pia22947-1600.jpg",
      date: "2023-04-15",
      center: "NASA Juno"
    }
  ];

  const handleImageClick = useCallback((imageItem) => {
    // Convert our featured image format to match the expected format
    const formattedData = {
      data: [{
        title: imageItem.title,
        description: imageItem.description,
        date_created: imageItem.date,
        center: imageItem.center
      }]
    };
    
    setSelectedImage(imageItem.imageUrl);
    setSelectedImageData(formattedData);
    onImageViewerToggle && onImageViewerToggle(true);
  }, [onImageViewerToggle]);

  const handleCloseViewer = useCallback(() => {
    setSelectedImage(null);
    setSelectedImageData(null);
    onImageViewerToggle && onImageViewerToggle(false);
  }, [onImageViewerToggle]);

  return (
    <div className="star-background" style={{ 
      minHeight: "100vh", 
      padding: "15px",
      position: "relative"
    }}>
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "25px"
      }}>
        {/* Hero Section */}
        <div style={{ textAlign: "center", marginBottom: "10px", marginTop: "20px" }}>
          <h1 style={{ 
            color: "#00d4ff", 
            fontSize: "42px",
            fontWeight: "700",
            marginBottom: "15px",
            textShadow: "0 0 30px rgba(0, 212, 255, 0.6)",
            background: "linear-gradient(45deg, #00d4ff, #0099cc)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Explore the Universe
          </h1>
          <p style={{ 
            color: "rgba(255, 255, 255, 0.9)", 
            fontSize: "22px",
            maxWidth: "800px",
            margin: "0 auto",
            lineHeight: "1.6"
          }}>
            Journey through NASA's most stunning images of space. Click on any image below to explore in incredible detail with our advanced image viewer.
          </p>
        </div>

        {/* Featured Images Gallery */}
        <div style={{
          background: "rgba(0, 0, 0, 0.15)",
          borderRadius: "15px",
          padding: "20px",
          border: "1px solid rgba(0, 212, 255, 0.4)",
          backdropFilter: "blur(3px)"
        }}>
          <h2 style={{ 
            color: "#00d4ff", 
            textAlign: "center", 
            marginBottom: "20px",
            fontSize: "26px",
            fontWeight: "600"
          }}>
            Featured NASA Imagery
          </h2>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "18px",
          }}>
            {featuredImages.map((image) => (
              <div
                key={image.id}
                style={{
                  background: "rgba(20, 20, 20, 0.9)",
                  borderRadius: "20px",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.4s ease",
                  border: "2px solid rgba(255, 255, 255, 0.1)",
                  position: "relative"
                }}
                onClick={() => handleImageClick(image)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.border = "2px solid rgba(0, 212, 255, 0.6)";
                  e.currentTarget.style.boxShadow = "0 15px 40px rgba(0, 212, 255, 0.3)";
                  const img = e.currentTarget.querySelector('img');
                  if (img) img.style.transform = "scale(1.05)";
                  const overlay = e.currentTarget.querySelector('.hover-overlay');
                  if (overlay) overlay.style.opacity = 1;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.border = "2px solid rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.boxShadow = "none";
                  const img = e.currentTarget.querySelector('img');
                  if (img) img.style.transform = "scale(1)";
                  const overlay = e.currentTarget.querySelector('.hover-overlay');
                  if (overlay) overlay.style.opacity = 0;
                }}
              >
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <img
                    src={image.imageUrl}
                    alt={image.title}
                    style={{ 
                      width: "100%", 
                      height: "250px", 
                      objectFit: "cover",
                      transition: "transform 0.4s ease"
                    }}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/400x250/0a0a0a/00d4ff?text=NASA+Image";
                    }}
                  />
                  <div 
                    className="hover-overlay"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "rgba(0, 212, 255, 0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: 0,
                      transition: "opacity 0.3s ease",
                      backdropFilter: "blur(2px)"
                    }}
                  >
                    <div style={{
                      background: "rgba(0, 212, 255, 0.9)",
                      color: "white",
                      padding: "12px 24px",
                      borderRadius: "30px",
                      fontSize: "16px",
                      fontWeight: "600",
                      textTransform: "uppercase",
                      letterSpacing: "1px"
                    }}>
                      Explore in Detail
                    </div>
                  </div>
                </div>
                
                <div style={{ padding: "25px" }}>
                  <h3 style={{ 
                    margin: "0 0 15px 0", 
                    fontSize: "20px", 
                    fontWeight: "600",
                    color: "#00d4ff",
                    lineHeight: "1.3"
                  }}>
                    {image.title}
                  </h3>
                  <p style={{ 
                    margin: "0 0 15px 0", 
                    fontSize: "15px", 
                    lineHeight: "1.5",
                    color: "rgba(255, 255, 255, 0.9)",
                    height: "60px",
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical"
                  }}>
                    {image.description}
                  </p>
                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    fontSize: "13px"
                  }}>
                    <span style={{ color: "#00d4ff", fontWeight: "600" }}>
                      {new Date(image.date).toLocaleDateString()}
                    </span>
                    <span style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                      {image.center}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div style={{
          textAlign: "center",
          background: "rgba(0, 0, 0, 0.1)",
          borderRadius: "12px",
          padding: "18px",
          border: "1px solid rgba(0, 212, 255, 0.3)",
          backdropFilter: "blur(3px)"
        }}>
          <h3 style={{ 
            color: "#00d4ff", 
            fontSize: "24px",
            marginBottom: "15px"
          }}>
            Want to explore more?
          </h3>
          <p style={{ 
            color: "rgba(255, 255, 255, 0.8)", 
            fontSize: "16px",
            marginBottom: "0"
          }}>
            Visit our Search page to find specific NASA images, explore our 3D Solar System, or view Earth from space!
          </p>
        </div>
      </div>

      {/* Image Viewer Modal */}
      {selectedImage && (
        <ImageViewer
          imageUrl={selectedImage}
          imageData={selectedImageData}
          onClose={handleCloseViewer}
        />
      )}
    </div>
  );
};

export default Home;
