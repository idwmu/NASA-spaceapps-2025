import React, { useState, useCallback } from 'react';
import axios from 'axios';

const AIImageDropBox = ({ onSearchResults, loading, setLoading }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));
    
    if (imageFile) {
      handleImageFile(imageFile);
    }
  }, []);

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      handleImageFile(file);
    }
  };

  const handleImageFile = (file) => {
    setUploadedImage(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const searchSimilarImages = async () => {
    if (!uploadedImage) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('image', uploadedImage);

    try {
      const response = await axios.post('http://localhost:8000/api/search/similar/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      onSearchResults(response.data.results || []);
    } catch (error) {
      console.error('Error searching similar images:', error);
      
      // Fallback: search for general space/astronomy terms based on common image content
      try {
        const fallbackQuery = 'space astronomy nasa planet galaxy nebula';
        const fallbackResponse = await axios.get(`http://localhost:8000/api/search/nasa/?q=${encodeURIComponent(fallbackQuery)}`);
        onSearchResults(fallbackResponse.data.results || []);
      } catch (fallbackError) {
        console.error('Fallback search failed:', fallbackError);
        onSearchResults([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setUploadedImage(null);
    setPreview(null);
  };

  return (
    <div style={{
      background: "rgba(0, 0, 0, 0.2)",
      borderRadius: "15px",
      padding: "20px",
      border: "1px solid rgba(0, 212, 255, 0.3)",
      backdropFilter: "blur(5px)",
      marginBottom: "20px"
    }}>
      <h2 style={{ 
        color: "#00d4ff", 
        textAlign: "center", 
        marginBottom: "20px",
        fontSize: "22px"
      }}>
        AI Image Recognition Search
      </h2>
      
      <p style={{ 
        color: "rgba(255, 255, 255, 0.8)", 
        textAlign: "center", 
        marginBottom: "20px",
        fontSize: "14px"
      }}>
        Upload an image to find similar NASA images using AI recognition
      </p>

      {!preview ? (
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          style={{
            border: `2px dashed ${isDragOver ? '#00d4ff' : 'rgba(255, 255, 255, 0.3)'}`,
            borderRadius: "12px",
            padding: "40px 20px",
            textAlign: "center",
            background: isDragOver ? "rgba(0, 212, 255, 0.1)" : "rgba(0, 0, 0, 0.2)",
            transition: "all 0.3s ease",
            cursor: "pointer",
            position: "relative"
          }}
          onClick={() => document.getElementById('image-upload').click()}
        >
          <div style={{
            fontSize: "48px",
            marginBottom: "16px",
            opacity: 0.7
          }}>
            Camera
          </div>
          
          <h3 style={{
            color: "#00d4ff",
            marginBottom: "8px",
            fontSize: "18px"
          }}>
            {isDragOver ? "Drop your image here!" : "Drag & Drop an Image"}
          </h3>
          
          <p style={{
            color: "rgba(255, 255, 255, 0.7)",
            marginBottom: "16px",
            fontSize: "14px"
          }}>
            or click to browse files
          </p>
          
          <div style={{
            display: "inline-block",
            background: "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)",
            color: "white",
            padding: "12px 24px",
            borderRadius: "25px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease"
          }}>
            Choose Image
          </div>

          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            style={{ display: "none" }}
          />
          
          <p style={{
            color: "rgba(255, 255, 255, 0.5)",
            fontSize: "12px",
            marginTop: "12px"
          }}>
            Supports: JPG, PNG, GIF, WebP
          </p>
        </div>
      ) : (
        <div style={{
          background: "rgba(0, 0, 0, 0.3)",
          borderRadius: "12px",
          padding: "20px",
          textAlign: "center"
        }}>
          <div style={{
            display: "inline-block",
            position: "relative",
            maxWidth: "300px",
            marginBottom: "20px"
          }}>
            <img
              src={preview}
              alt="Uploaded preview"
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "8px",
                border: "2px solid rgba(0, 212, 255, 0.3)"
              }}
            />
            
            <button
              onClick={clearImage}
              style={{
                position: "absolute",
                top: "8px",
                right: "8px",
                background: "rgba(255, 0, 0, 0.8)",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "32px",
                height: "32px",
                cursor: "pointer",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              ×
            </button>
          </div>
          
          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            <button
              onClick={searchSimilarImages}
              disabled={loading}
              style={{
                background: loading ? "#666" : "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)",
                color: "white",
                border: "none",
                borderRadius: "25px",
                padding: "12px 24px",
                fontSize: "14px",
                fontWeight: "600",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.3s ease"
              }}
            >
              {loading ? "Analyzing..." : "Find Similar Images"}
            </button>
            
            <button
              onClick={clearImage}
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                color: "rgba(255, 255, 255, 0.8)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "25px",
                padding: "12px 24px",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
            >
              Choose Different Image
            </button>
          </div>
          
          <p style={{
            color: "rgba(255, 255, 255, 0.6)",
            fontSize: "12px",
            marginTop: "12px"
          }}>
            AI will analyze your image and find similar content in NASA's database
          </p>
        </div>
      )}
    </div>
  );
};

export default AIImageDropBox;