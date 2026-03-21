# Blue-Shift NASA Hackathon - Galactic Gateway

[![NASA](https://img.shields.io/badge/NASA-Space%20Explorer-blue?style=for-the-badge&logo=nasa)](https://nasa.gov)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org)
[![Django](https://img.shields.io/badge/Django-5.2.7-092E20?style=for-the-badge&logo=django)](https://djangoproject.com)
[![Python](https://img.shields.io/badge/Python-3.13-3776AB?style=for-the-badge&logo=python)](https://python.org)

## Project Overview

**Galactic Gateway** is an advanced space exploration platform developed for NASA's "Embiggen Your Eyes" challenge. Our mission is to democratize access to NASA's vast image datasets through an intuitive, feature-rich web application that enables users to explore, search, and discover patterns in cosmic imagery.

### Challenge Statement
The "Embiggen Your Eyes" challenge seeks a platform to explore NASA's vast image datasets, enabling zooming, labeling, and pattern discovery. Galactic Gateway delivers a comprehensive solution with:

- **2D Milky Way Galaxy Map** - Interactive visualization of our galaxy
- **3D Solar System Explorer** - Immersive planetary orbits and celestial mechanics
- **Earth View** - Detailed Earth observation and satellite imagery
- **AI-Powered Image Search** - Text and image-based similarity matching
- **Advanced Zoom & Navigation** - Explore high-resolution NASA imagery
- **Modern Space-Themed UI** - Intuitive design inspired by space exploration aesthetics

## Key Features

### **Dual Search System**
- **Text Search**: Query NASA's database using natural language
- **AI Image Recognition**: Upload images to find similar content using computer vision
- **Smart Keyword Mapping**: Intelligent search suggestions and scientific terminology

### **Interactive Visualization**
- **Galaxy View**: 2D representation of the Milky Way with stellar data
- **Solar System**: 3D interactive model with planetary orbits and real-time positions
- **Earth Explorer**: Satellite imagery and atmospheric data visualization
- **High-Resolution Zoom**: Explore images with advanced zoom capabilities

### **AI-Powered Features**
- **Image Similarity Matching**: Upload any space image to find similar NASA content
- **Color Analysis**: Automatic detection of dominant colors and patterns
- **Content Recognition**: Smart categorization of astronomical objects
- **Fallback Search**: Intelligent backup search when AI analysis is uncertain

### **Modern User Experience**
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark Space Theme**: Monochrome palette with cyan accents for optimal viewing
- **Smooth Animations**: Fluid transitions and interactive elements
- **Glassmorphism UI**: Modern design with backdrop blur effects

## Technology Stack

### Frontend
- **React 18.2.0** - Modern component-based UI
- **Framer Motion** - Smooth animations and transitions
- **Axios** - HTTP client for API communication
- **Lucide React** - Beautiful iconography
- **OpenSeadragon** - High-performance image zooming

### Backend
- **Django 5.2.7** - Robust web framework
- **Django REST Framework** - API development
- **Pillow** - Image processing and analysis
- **Requests** - NASA API integration
- **CORS Headers** - Cross-origin resource sharing

### APIs & Data Sources
- **NASA Images API** - Vast collection of space imagery
- **NASA APOD** - Astronomy Picture of the Day
- **Mars Rover APIs** - Latest images from Mars missions
- **Custom AI Analysis** - Image similarity and pattern recognition

## Quick Start

### Prerequisites
- **Python 3.13+** installed
- **Node.js 18+** and npm installed
- **Git** for version control

### Running the Application

1. **Clone the repository**
   ```bash
   git clone https://github.com/Progamer24/Blue-Shift-NASA-Hackathon.git
   cd Blue-Shift-NASA-Hackathon
   ```

2. **Start the Backend Server** (Django)
   ```bash
   cd nasa-backend
   pip install -r requirements.txt
   python manage.py runserver 0.0.0.0:8000
   ```

3. **Start the Frontend Application** (React)
   ```bash
   cd src
   npm install
   npm start
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Admin Panel: http://localhost:8000/admin

## Project Structure

```
Blue-Shift-NASA-Hackathon/
├── nasa-backend/                 # Django backend server
│   ├── api/                     # REST API endpoints
│   │   ├── views.py            # API view handlers
│   │   ├── models.py           # Database models
│   │   ├── serializers.py      # Data serialization
│   │   └── nasa_services.py    # NASA API integration
│   ├── backend/                # Django configuration
│   ├── requirements.txt        # Python dependencies
│   └── manage.py              # Django management script
│
├── src/                        # React frontend application
│   ├── components/             # Reusable React components
│   │   ├── NavBar.jsx         # Navigation component
│   │   ├── AIImageDropBox.jsx # AI image upload
│   │   ├── ImageViewer.jsx    # High-res image viewer
│   │   └── ParticleBackground.jsx # Animated background
│   ├── pages/                  # Main application pages
│   │   ├── Home.jsx           # Landing page
│   │   ├── ImageSearchPage.jsx # Search interface
│   │   ├── SolarSystemPage.jsx # 3D solar system
│   │   └── EarthPage.jsx      # Earth exploration
│   ├── styles/                # CSS styling
│   └── App.jsx               # Main application component
│
├── package.json               # Frontend dependencies
└── README.md                 # Project documentation
```

## Usage Guide

### **Searching for Images**
1. **Text Search**: Enter keywords like "Mars", "Saturn rings", or "Hubble nebula"
2. **Image Search**: Drag and drop any space image to find similar NASA content
3. **Browse Results**: Click on any image to open the high-resolution viewer
4. **Zoom & Explore**: Use mouse wheel or touch gestures to zoom into details

### **Exploring Views**
- **Galaxy**: Navigate through our 2D Milky Way representation
- **Solar System**: Interact with 3D planetary models and orbits
- **Earth**: Explore satellite imagery and atmospheric data
- **Search**: Access the full NASA image database

### **AI Features**
- Upload astronomical images to find similar content
- Color-based image analysis for pattern matching
- Smart keyword extraction from visual content
- Fallback search for comprehensive results

## Configuration

### Environment Variables
Create a `.env` file in the `nasa-backend` directory:
```env
NASA_API_KEY=your_nasa_api_key_here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

### API Endpoints
- `GET /api/search/nasa/?q={query}` - Text-based image search
- `POST /api/search/similar/` - Image similarity search
- `GET /api/nasa/apod/` - Astronomy Picture of the Day
- `GET /api/search/popular/` - Popular search terms

## Contributing

We welcome contributions to enhance Galactic Gateway! Please feel free to:
- Report bugs and issues
- Suggest new features
- Submit pull requests
- Improve documentation

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- **NASA** for providing incredible APIs and image datasets
- **The Open Source Community** for amazing tools and libraries
- **Space Enthusiasts** worldwide for inspiration and feedback

---

**Built with love for space exploration and discovery**

*Embiggen your eyes and explore the cosmos!*
