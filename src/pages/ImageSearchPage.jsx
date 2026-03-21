import React, { useState } from "react";
import axios from "axios";
import ImageViewer from "../components/ImageViewer";
import AIImageDropBox from "../components/AIImageDropBox";

const ImageSearchPage = ({ onImageViewerToggle }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageData, setSelectedImageData] = useState(null);

  const handleImageClick = (item) => {
    // Get the highest resolution image available
    const imageUrl = item.image_url || item.thumbnail_url;
    if (imageUrl) {
      setSelectedImage(imageUrl);
      setSelectedImageData(item);
      onImageViewerToggle && onImageViewerToggle(true);
    }
  };

  const handleCloseViewer = () => {
    setSelectedImage(null);
    setSelectedImageData(null);
    onImageViewerToggle && onImageViewerToggle(false);
  };

  const handleImageSearchResults = (results) => {
    setSearchResults(results);
    setSearchQuery(''); // Clear text search when using image search
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:8000/api/search/nasa/?q=${encodeURIComponent(searchQuery)}`);
      setSearchResults(response.data.results || []);
    } catch (error) {
      console.error('Error searching images:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="star-background" style={{ 
      minHeight: "100vh", 
      padding: "15px"
    }}>
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "25px"
      }}>
        {/* Header */}
        <div style={{ textAlign: "center" }}>
          <h1 style={{ 
            color: "#00d4ff", 
            marginBottom: "10px",
            fontSize: "36px",
            fontWeight: "700",
            textShadow: "0 0 20px rgba(0, 212, 255, 0.5)"
          }}>
            NASA Image Explorer
          </h1>
          <p style={{ 
            color: "rgba(255, 255, 255, 0.8)", 
            fontSize: "18px",
            margin: "0"
          }}>
            Search and explore NASA's vast collection of space imagery
          </p>
        </div>

        {/* Enhanced Search Section */}
        <div style={{
          background: "rgba(0, 0, 0, 0.2)",
          borderRadius: "15px",
          padding: "20px",
          border: "1px solid rgba(0, 212, 255, 0.3)",
          backdropFilter: "blur(5px)"
        }}>
          <h2 style={{ 
            color: "#00d4ff", 
            textAlign: "center", 
            marginBottom: "20px",
            fontSize: "22px"
          }}>
            Search NASA Archives
          </h2>
          
          {/* Text Search */}
          <form onSubmit={handleSearch} style={{ 
            display: "flex", 
            gap: "12px", 
            marginBottom: "20px",
            justifyContent: "center",
            flexWrap: "wrap"
          }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search NASA images, missions, planets..."
              style={{
                padding: "15px 20px",
                borderRadius: "50px",
                border: "2px solid rgba(255, 255, 255, 0.2)",
                background: "rgba(0, 0, 0, 0.3)",
                color: "white",
                fontSize: "16px",
                minWidth: "300px",
                maxWidth: "500px",
                flex: 1,
                backdropFilter: "blur(5px)",
                transition: "all 0.3s ease"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#00d4ff";
                e.target.style.boxShadow = "0 0 20px rgba(0, 212, 255, 0.3)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                e.target.style.boxShadow = "none";
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "15px 30px",
                background: loading ? "#666" : "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)",
                color: "white",
                border: "none",
                borderRadius: "50px",
                cursor: loading ? "not-allowed" : "pointer",
                fontSize: "16px",
                fontWeight: "600",
                transition: "all 0.3s ease",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                minWidth: "120px"
              }}
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {/* Quick Search Suggestions */}
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "14px", marginBottom: "10px" }}>
              Popular searches:
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
              {["Mars", "Jupiter", "Saturn", "Nebula", "Galaxy", "Earth", "Moon", "ISS"].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  style={{
                    background: "rgba(0, 212, 255, 0.1)",
                    border: "1px solid rgba(0, 212, 255, 0.3)",
                    color: "#00d4ff",
                    padding: "5px 12px",
                    borderRadius: "15px",
                    fontSize: "12px",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(0, 212, 255, 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "rgba(0, 212, 255, 0.1)";
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* AI Image Search */}
        <AIImageDropBox 
          onSearchResults={handleImageSearchResults}
          loading={loading}
          setLoading={setLoading}
        />

        {/* Tips Section */}
        {searchResults.length === 0 && !loading && !searchQuery && (
          <div style={{
            background: "rgba(0, 0, 0, 0.1)",
            borderRadius: "15px",
            padding: "20px",
            border: "1px solid rgba(0, 212, 255, 0.2)",
            backdropFilter: "blur(5px)"
          }}>
            <h3 style={{ 
              color: "#00d4ff", 
              marginBottom: "15px",
              fontSize: "18px",
              textAlign: "center"
            }}>
              Pro Tips for Better Results
            </h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "15px",
              color: "rgba(255, 255, 255, 0.8)",
              fontSize: "14px"
            }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "24px", marginBottom: "8px" }}>Search</div>
                <strong>Text Search:</strong> Try specific terms like "Mars rover", "Saturn rings", or "Hubble nebula"
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "24px", marginBottom: "8px" }}>Image</div>
                <strong>Image Search:</strong> Upload space photos, astronomical images, or planetary pictures
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "24px", marginBottom: "8px" }}>AI</div>
                <strong>AI Recognition:</strong> Our AI analyzes colors, shapes, and patterns to find similar content
              </div>
            </div>
          </div>
        )}

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div style={{
            background: "rgba(0, 0, 0, 0.2)",
            borderRadius: "15px",
            padding: "20px",
            border: "1px solid rgba(0, 212, 255, 0.3)",
            backdropFilter: "blur(5px)"
          }}>
            <h2 style={{ 
              color: "#00d4ff", 
              marginBottom: "20px",
              fontSize: "22px"
            }}>
              {searchQuery ? `Text Search Results for "${searchQuery}"` : 'AI Image Search Results'} ({searchResults.length} found)
            </h2>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "18px",
            }}>
              {searchResults.slice(0, 12).map((item, index) => (
                <div
                  key={index}
                  style={{
                    background: "rgba(20, 20, 20, 0.8)",
                    borderRadius: "15px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    border: "2px solid rgba(255, 255, 255, 0.1)",
                    position: "relative"
                  }}
                  onClick={() => handleImageClick(item)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.border = "2px solid rgba(0, 212, 255, 0.5)";
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 212, 255, 0.3)";
                    const zoomHint = e.currentTarget.querySelector('.zoom-hint');
                    if (zoomHint) zoomHint.style.opacity = 1;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.border = "2px solid rgba(255, 255, 255, 0.1)";
                    e.currentTarget.style.boxShadow = "none";
                    const zoomHint = e.currentTarget.querySelector('.zoom-hint');
                    if (zoomHint) zoomHint.style.opacity = 0;
                  }}
                >
                  {item.image_url && (
                    <div style={{ position: "relative" }}>
                      <img
                        src={item.thumbnail_url || item.image_url}
                        alt={item.title || 'NASA Image'}
                        style={{ 
                          width: "100%", 
                          height: "200px", 
                          objectFit: "cover",
                          transition: "transform 0.3s ease"
                        }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                      {/* Zoom overlay hint */}
                      <div 
                        className="zoom-hint"
                        style={{
                          position: "absolute",
                          top: "10px",
                          right: "10px",
                          background: "rgba(0, 212, 255, 0.9)",
                          color: "white",
                          padding: "8px 12px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "600",
                          opacity: 0,
                          transition: "opacity 0.3s ease",
                          backdropFilter: "blur(5px)"
                        }}
                      >
                        Click to explore
                      </div>
                    </div>
                  )}
                  <div style={{ padding: "20px", color: "white" }}>
                    <h3 style={{ 
                      margin: "0 0 10px 0", 
                      fontSize: "16px", 
                      fontWeight: "600",
                      color: "#00d4ff",
                      lineHeight: "1.3"
                    }}>
                      {item.title || 'Untitled'}
                    </h3>
                    <p style={{ 
                      margin: "0 0 15px 0", 
                      fontSize: "14px", 
                      opacity: 0.8, 
                      lineHeight: "1.4",
                      color: "rgba(255, 255, 255, 0.9)"
                    }}>
                      {item.description?.substring(0, 120) || 'No description available'}...
                    </p>
                    {item.date_created && (
                      <p style={{ 
                        margin: "0", 
                        fontSize: "12px", 
                        opacity: 0.6,
                        color: "#00d4ff"
                      }}>
                        {new Date(item.date_created).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {!loading && searchResults.length === 0 && (searchQuery || document.querySelector('input[type="file"]')?.files?.length) && (
          <div style={{
            textAlign: "center",
            padding: "40px",
            background: "rgba(0, 0, 0, 0.1)",
            borderRadius: "15px",
            border: "1px solid rgba(255, 255, 255, 0.1)"
          }}>
            <h3 style={{ color: "#00d4ff", marginBottom: "10px" }}>No results found</h3>
            <p style={{ color: "rgba(255, 255, 255, 0.7)" }}>
              {searchQuery 
                ? 'Try searching for different keywords like "Mars", "Jupiter", or "Nebula"'
                : 'Try uploading a different image or search using text keywords'
              }
            </p>
          </div>
        )}

        {/* Image Viewer Modal */}
        {selectedImage && (
          <ImageViewer
            imageUrl={selectedImage}
            imageData={selectedImageData}
            onClose={handleCloseViewer}
          />
        )}
      </div>
    </div>
  );
};

export default ImageSearchPage;
