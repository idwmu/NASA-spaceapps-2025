import os
from django.conf import settings
from django.http import FileResponse, Http404, JsonResponse
from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from .models import Dataset, Annotation, ImageMetadata, TileCache
from .serializers import DatasetSerializer, AnnotationSerializer, ImageMetadataSerializer, TileCacheSerializer
from .nasa_services import NASADataFetcher
import tempfile
import base64
from PIL import Image
import io


@api_view(['POST'])
def search_similar_images(request):
    """
    Search for similar NASA images based on uploaded image
    POST /api/search/similar/ with multipart form data containing 'image' file
    """
    if 'image' not in request.FILES:
        return Response({
            'error': 'No image file provided'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    uploaded_file = request.FILES['image']
    
    # Basic image validation
    try:
        image = Image.open(uploaded_file)
        image.verify()
    except Exception:
        return Response({
            'error': 'Invalid image file'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # For now, implement a simple keyword-based similarity search
    # In a production environment, you would use computer vision AI models
    similarity_service = ImageSimilarityService()
    results = similarity_service.find_similar_images(uploaded_file)
    
    return Response({
        'query': 'image_similarity_search',
        'count': len(results),
        'results': results
    })


class ImageSimilarityService:
    """
    Service for finding similar images using various techniques
    """
    
    def find_similar_images(self, uploaded_file, limit=20):
        """
        Find similar images to the uploaded file
        Currently uses keyword-based matching but can be extended with AI
        """
        # Reset file pointer
        uploaded_file.seek(0)
        
        # Analyze the uploaded image to extract keywords
        keywords = self.analyze_image_content(uploaded_file)
        
        # Search NASA database using extracted keywords
        search_service = NASAImageSearchService()
        results = []
        
        for keyword in keywords[:3]:  # Use top 3 keywords
            try:
                keyword_results = search_service.search_images(keyword, limit // len(keywords))
                results.extend(keyword_results)
                if len(results) >= limit:
                    break
            except Exception as e:
                print(f"Error searching for keyword '{keyword}': {e}")
                continue
        
        # Remove duplicates based on nasa_id
        seen_ids = set()
        unique_results = []
        for result in results:
            if result.get('nasa_id') not in seen_ids:
                seen_ids.add(result.get('nasa_id'))
                unique_results.append(result)
        
        return unique_results[:limit]
    
    def analyze_image_content(self, image_file):
        """
        Analyze uploaded image to extract relevant keywords
        This is a simplified version - in production you'd use ML models
        """
        try:
            # Reset file pointer
            image_file.seek(0)
            
            # Open and analyze the image
            image = Image.open(image_file)
            
            # Get basic image properties
            width, height = image.size
            mode = image.mode
            
            # Simple heuristic-based keyword extraction
            keywords = ['space', 'astronomy', 'nasa']
            
            # Add keywords based on image characteristics
            if width > height:
                keywords.extend(['panoramic', 'landscape', 'wide field'])
            elif height > width:
                keywords.extend(['portrait', 'vertical'])
            
            # Add keywords based on color analysis (simplified)
            if mode == 'RGB':
                # Convert to analyze colors (simplified approach)
                colors = image.getcolors(maxcolors=256*256*256)
                if colors:
                    # Analyze dominant colors
                    dominant_colors = sorted(colors, key=lambda x: x[0], reverse=True)[:5]
                    
                    for count, (r, g, b) in dominant_colors:
                        # Simple color-to-keyword mapping
                        if r > 200 and g > 200 and b > 200:
                            keywords.append('bright')
                        elif r < 50 and g < 50 and b < 50:
                            keywords.extend(['dark', 'space', 'deep field'])
                        elif r > g and r > b:
                            keywords.extend(['red', 'mars', 'nebula'])
                        elif b > r and b > g:
                            keywords.extend(['blue', 'earth', 'galaxy'])
                        elif g > r and g > b:
                            keywords.extend(['green', 'earth', 'aurora'])
            
            # Add general space-related keywords for better results
            space_keywords = [
                'galaxy', 'nebula', 'planet', 'star', 'moon', 'saturn', 'jupiter', 
                'mars', 'earth', 'venus', 'mercury', 'uranus', 'neptune', 'pluto',
                'asteroid', 'comet', 'hubble', 'telescope', 'solar system',
                'black hole', 'supernova', 'cosmic', 'interstellar'
            ]
            
            keywords.extend(space_keywords[:10])  # Add some general keywords
            
            return list(set(keywords))  # Remove duplicates
            
        except Exception as e:
            print(f"Error analyzing image: {e}")
            # Return default space-related keywords if analysis fails
            return ['space', 'astronomy', 'nasa', 'galaxy', 'nebula', 'planet', 'star']


@api_view(['GET'])
def search_nasa_images(request):
    """
    Search NASA images by keyword
    GET /api/search/images/?q=mercury&limit=20
    """
    query = request.GET.get('q', '').strip()
    limit = int(request.GET.get('limit', 20))
    
    if not query:
        return Response({'error': 'Query parameter required'}, status=400)
    
    # Search service
    search_service = NASAImageSearchService()
    results = search_service.search_images(query, limit)
    
    return Response({
        'query': query,
        'count': len(results),
        'results': results
    })

@api_view(['GET'])
def get_image_details(request, nasa_id):
    """
    Get detailed information about a specific NASA image
    GET /api/images/{nasa_id}/
    """
    try:
        from .models import NASASearchResult
        result = NASASearchResult.objects.get(nasa_id=nasa_id)
        search_service = NASAImageSearchService()
        data = search_service.result_to_dict(result)
        return Response(data)
    except NASASearchResult.DoesNotExist:
        return Response({'error': 'Image not found'}, status=404)


class DatasetViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for NASA datasets
    GET /api/datasets/ - List all datasets
    GET /api/datasets/{slug}/ - Get specific dataset details
    """
    queryset = Dataset.objects.all()
    serializer_class = DatasetSerializer
    lookup_field = "slug"  # Use slug instead of ID in URLs

    @action(detail=True, methods=['get'])
    def info(self, request, slug=None):
        """Custom endpoint: /api/datasets/{slug}/info/"""
        dataset = self.get_object()
        return Response(self.get_serializer(dataset).data)

class AnnotationViewSet(viewsets.ModelViewSet):
    """
    Full CRUD API for user annotations
    GET /api/annotations/ - List annotations
    POST /api/annotations/ - Create new annotation
    PUT /api/annotations/{id}/ - Update annotation
    DELETE /api/annotations/{id}/ - Delete annotation
    """
    queryset = Annotation.objects.all().select_related('dataset')
    serializer_class = AnnotationSerializer
    
    def get_queryset(self):
        """Filter annotations by dataset if specified"""
        queryset = super().get_queryset()
        dataset = self.request.query_params.get('dataset')
        if dataset:
            queryset = queryset.filter(dataset__slug=dataset)
        return queryset

class ImageMetadataViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API for NASA image metadata
    GET /api/metadata/ - List all image metadata
    GET /api/metadata/{id}/ - Get specific metadata
    """
    queryset = ImageMetadata.objects.all()
    serializer_class = ImageMetadataSerializer
    
    def get_queryset(self):
        """Filter by dataset if specified"""
        queryset = super().get_queryset()
        dataset = self.request.query_params.get('dataset')
        if dataset:
            queryset = queryset.filter(dataset__slug=dataset)
        return queryset

@api_view(['GET'])
def nasa_apod(request):
    """
    Get NASA's Astronomy Picture of the Day
    GET /api/nasa/apod/ - Today's picture
    GET /api/nasa/apod/?date=2023-10-01 - Specific date
    """
    date = request.GET.get('date', None)
    fetcher = NASADataFetcher()
    data = fetcher.fetch_apod(date)
    if data:
        return Response(data)
    return Response({'error': 'Failed to fetch APOD data'}, status=400)

@api_view(['GET'])
def search_features(request):
    """
    Search annotations by feature name
    GET /api/search/?q=crater - Search for "crater" in annotations
    """
    q = request.GET.get('q', '').strip()
    if not q:
        return Response({"results": []})
    
    annotations = Annotation.objects.filter(feature_name__icontains=q)[:50]
    serializer = AnnotationSerializer(annotations, many=True)
    return Response({"results": serializer.data})

def get_tile(request, dataset, z, x, y, ext):
    """
    Serve map tiles for frontend display
    GET /tiles/{dataset}/{z}/{x}/{y}.png - Get specific tile
    """
    # Sanitize dataset slug to prevent directory traversal
    ds_slug = os.path.basename(dataset)
    base_tiles_dir = os.path.join(settings.TILES_ROOT, ds_slug)
    
    tile_path = os.path.join(base_tiles_dir, str(z), str(x), f"{y}.{ext}")
    
    # Try alternative file extension if requested one doesn't exist
    if not os.path.exists(tile_path):
        alt_ext = 'png' if ext.lower() == 'jpg' else 'jpg'
        alt_path = os.path.join(base_tiles_dir, str(z), str(x), f"{y}.{alt_ext}")
        if os.path.exists(alt_path):
            tile_path = alt_path
    
    if os.path.exists(tile_path):
        content_type = "image/png" if tile_path.endswith('.png') else "image/jpeg"
        return FileResponse(open(tile_path, 'rb'), content_type=content_type)
    
    raise Http404("Tile not found")


from .nasa_services import NASAImageSearchService
from .models import NASASearchResult

@api_view(['GET'])
def search_nasa_images(request):
    """
    Search NASA images by keyword
    GET /api/search/nasa/?q=mercury&limit=20
    """
    query = request.GET.get('q', '').strip()
    limit = min(int(request.GET.get('limit', 20)), 50)  # Max 50 results
    
    if not query:
        return Response({
            'error': 'Query parameter "q" is required'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    if len(query) < 2:
        return Response({
            'error': 'Query must be at least 2 characters'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # Use our NASA search service
    search_service = NASAImageSearchService()
    results = search_service.search_images(query, limit)
    
    return Response({
        'query': query,
        'count': len(results),
        'results': results
    })

@api_view(['GET'])
def get_nasa_image_details(request, nasa_id):
    """
    Get detailed info about a specific NASA image
    GET /api/nasa/image/{nasa_id}/
    """
    try:
        result = NASASearchResult.objects.get(nasa_id=nasa_id)
        search_service = NASAImageSearchService()
        data = search_service.result_to_dict(result)
        return Response(data)
    except NASASearchResult.DoesNotExist:
        return Response({
            'error': 'Image not found'
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def get_popular_searches(request):
    """
    Get most popular search terms
    GET /api/search/popular/
    """
    from .models import SearchQuery
    popular = SearchQuery.objects.order_by('-search_count')[:10]
    
    return Response({
        'popular_searches': [
            {
                'query': sq.query,
                'count': sq.search_count,
                'last_searched': sq.last_searched
            } for sq in popular
        ]
    })
