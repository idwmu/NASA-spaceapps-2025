import React, { useEffect, useRef, useState } from 'react';
import OpenSeadragon from 'openseadragon';

const ImageViewer = ({ imageUrl, imageData, onClose }) => {
  const viewerRef = useRef(null);
  const [viewer, setViewer] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!imageUrl || !viewerRef.current) return;

    setIsLoading(true);
    setError(null);

    try {
      // Initialize OpenSeadragon viewer
      const viewerInstance = OpenSeadragon({
        element: viewerRef.current,
        prefixUrl: "/openseadragon/images/",
        tileSources: {
          type: 'image',
          url: imageUrl
        },
        showNavigationControl: true,
        navigationControlAnchor: OpenSeadragon.ControlAnchor.TOP_RIGHT,
        showZoomControl: true,
        showHomeControl: true,
        showFullPageControl: true,
        zoomInButton: 'zoom-in-btn',
        zoomOutButton: 'zoom-out-btn',
        homeButton: 'home-btn',
        fullPageButton: 'fullscreen-btn',
        animationTime: 0.5,
        blendTime: 0.1,
        constrainDuringPan: true,
        maxZoomPixelRatio: 5,
        minZoomLevel: 0.5,
        visibilityRatio: 1,
        zoomPerScroll: 2,
        gestureSettingsMouse: {
          scrollToZoom: true,
          clickToZoom: true,
          dblClickToZoom: true,
          pinchToZoom: true,
          flickEnabled: true,
          flickMinSpeed: 120,
          flickMomentum: 0.25
        }
      });

      viewerInstance.addHandler('open', () => {
        setIsLoading(false);
      });

      viewerInstance.addHandler('open-failed', () => {
        setError('Failed to load image');
        setIsLoading(false);
      });

      setViewer(viewerInstance);

      return () => {
        if (viewerInstance) {
          viewerInstance.destroy();
        }
      };
    } catch (err) {
      setError('Failed to initialize viewer');
      setIsLoading(false);
    }
  }, [imageUrl]);

  const handleClose = () => {
    if (viewer) {
      viewer.destroy();
    }
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <div 
      className="modal-overlay"
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.9)',
        backdropFilter: 'blur(10px)',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div 
        className="modal-content"
        style={{
          background: 'rgba(10, 10, 10, 0.95)',
          border: '2px solid rgba(0, 212, 255, 0.3)',
          borderRadius: '20px',
          width: '95vw',
          height: '90vh',
          maxWidth: '1400px',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          backdropFilter: 'blur(20px)'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 30px',
          borderBottom: '1px solid rgba(0, 212, 255, 0.2)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{
              color: '#00d4ff',
              margin: '0 0 5px 0',
              fontSize: '24px',
              fontWeight: '600'
            }}>
              {imageData?.data?.[0]?.title || 'NASA Image'}
            </h2>
            {imageData?.data?.[0]?.center && (
              <p style={{
                color: 'rgba(255, 255, 255, 0.7)',
                margin: 0,
                fontSize: '14px'
              }}>
                {imageData.data[0].center} • {imageData.data[0].date_created ? new Date(imageData.data[0].date_created).toLocaleDateString() : 'Unknown Date'}
              </p>
            )}
          </div>
          
          <button
            onClick={handleClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#00d4ff',
              fontSize: '28px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: '5px',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(0, 212, 255, 0.1)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'none';
              e.target.style.transform = 'scale(1)';
            }}
          >
            ×
          </button>
        </div>

        {/* Main Content */}
        <div style={{
          flex: 1,
          display: 'flex',
          gap: '20px',
          padding: '20px'
        }}>
          {/* Image Viewer */}
          <div style={{
            flex: '2',
            position: 'relative',
            background: 'rgba(0, 0, 0, 0.5)',
            borderRadius: '15px',
            overflow: 'hidden',
            border: '1px solid rgba(0, 212, 255, 0.2)'
          }}>
            {isLoading && (
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: '#00d4ff',
                fontSize: '18px',
                zIndex: 10
              }}>
                <div className="loading-spinner"></div>
                <p style={{ marginTop: '10px', textAlign: 'center' }}>Loading high-resolution image...</p>
              </div>
            )}
            
            {error && (
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: '#ff4444',
                fontSize: '18px',
                textAlign: 'center',
                zIndex: 10
              }}>
                <p>{error}</p>
                <img 
                  src={imageUrl} 
                  alt="Fallback" 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '300px', 
                    borderRadius: '10px',
                    marginTop: '10px'
                  }}
                />
              </div>
            )}
            
            <div 
              ref={viewerRef}
              style={{
                width: '100%',
                height: '100%',
                minHeight: '400px'
              }}
            />
          </div>

          {/* Info Panel */}
          <div style={{
            flex: '1',
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '15px',
            padding: '20px',
            border: '1px solid rgba(0, 212, 255, 0.2)',
            maxHeight: '100%',
            overflowY: 'auto'
          }}>
            <h3 style={{
              color: '#00d4ff',
              marginTop: 0,
              marginBottom: '15px',
              fontSize: '20px'
            }}>
              Image Details
            </h3>
            
            {imageData?.data?.[0]?.description && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: '16px',
                  marginBottom: '8px'
                }}>
                  Description
                </h4>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  lineHeight: '1.6',
                  fontSize: '14px',
                  margin: 0
                }}>
                  {imageData.data[0].description}
                </p>
              </div>
            )}

            <div style={{
              display: 'grid',
              gap: '15px'
            }}>
              {imageData?.data?.[0]?.photographer && (
                <div>
                  <h4 style={{ color: '#00d4ff', fontSize: '14px', margin: '0 0 5px 0' }}>Photographer</h4>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0, fontSize: '13px' }}>
                    {imageData.data[0].photographer}
                  </p>
                </div>
              )}

              {imageData?.data?.[0]?.location && (
                <div>
                  <h4 style={{ color: '#00d4ff', fontSize: '14px', margin: '0 0 5px 0' }}>Location</h4>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0, fontSize: '13px' }}>
                    {imageData.data[0].location}
                  </p>
                </div>
              )}

              {imageData?.data?.[0]?.keywords && (
                <div>
                  <h4 style={{ color: '#00d4ff', fontSize: '14px', margin: '0 0 5px 0' }}>Keywords</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {imageData.data[0].keywords.slice(0, 10).map((keyword, index) => (
                      <span
                        key={index}
                        style={{
                          background: 'rgba(0, 212, 255, 0.2)',
                          color: '#00d4ff',
                          padding: '4px 8px',
                          borderRadius: '12px',
                          fontSize: '11px',
                          border: '1px solid rgba(0, 212, 255, 0.3)'
                        }}
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Controls */}
            <div style={{
              marginTop: '30px',
              padding: '15px 0',
              borderTop: '1px solid rgba(0, 212, 255, 0.2)'
            }}>
              <h4 style={{
                color: '#00d4ff',
                fontSize: '14px',
                marginBottom: '10px'
              }}>
                Viewer Controls
              </h4>
              <div style={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '12px',
                lineHeight: '1.5'
              }}>
                <p>Click and drag to pan</p>
                <p>Scroll to zoom in/out</p>
                <p>Double-click to fit image</p>
                <p>📱 Pinch to zoom (mobile)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageViewer;