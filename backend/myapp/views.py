from rest_framework.permissions import IsAdminUser, BasePermission, SAFE_METHODS, AllowAny
from rest_framework.viewsets import ModelViewSet
from .models import *
from .serializers import *
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken

class ReadOnlyOrAdmin(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return request.user.is_authenticated and request.user.is_staff
    
class SiteSettingsView(ModelViewSet):
    queryset = SiteSettings.objects.all()
    serializer_class = SiteSettingsSerializer
    permission_classes = [ReadOnlyOrAdmin]
    
class NavigationSectionView(ModelViewSet):
    queryset = NavigationSection.objects.all()
    serializer_class = NavigationSectionSerializer
    permission_classes = [IsAdminUser]
    
class NavigationView(ModelViewSet):
    queryset = Navigation.objects.all()
    serializer_class = NavigationSerializer
    permission_classes = [ReadOnlyOrAdmin]
    
class NavbarNavigationView(APIView):
    permission_classes = [AllowAny]
    
    def get(self, request):
        navbar_section = NavigationSection.objects.filter(type='navbar').first()
        if not navbar_section:
            return Response([])
        navigations = Navigation.objects.filter(section=navbar_section, status=True).order_by('rank')
        serializer = NavigationSerializer(navigations, many=True)
        return Response(serializer.data)

    
class FaqView(ModelViewSet):
    queryset = Faq.objects.all()
    serializer_class = FaqSerializer
    permission_classes = [ReadOnlyOrAdmin]
    
class BlogView(ModelViewSet):
    queryset = Blog.objects.all()
    serializer_class = BlogSerializer
    permission_classes = [ReadOnlyOrAdmin]
    
class ContactView(ModelViewSet):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer

    def get_permissions(self):
        if self.action in ['create']:
            # Allow anyone to create contacts
            return [AllowAny()]
        # Require admin for other actions (list, retrieve, update, delete)
        return [IsAdminUser()]
    
class HeroSectionView(ModelViewSet):
    queryset = HeroSection.objects.all()
    serializer_class = HeroSectionSerializer
    permission_classes = [ReadOnlyOrAdmin]
    
class UniqueSectionView(ModelViewSet):
    queryset = UniqueSection.objects.all()
    serializer_class = UniqueSectionSerializer
    permission_classes = [ReadOnlyOrAdmin]
    
from rest_framework.parsers import MultiPartParser, FormParser

class HomeStatisticsView(ModelViewSet):
    queryset = HomeStatistics.objects.all()
    serializer_class = HomeStatisticsSerializer
    permission_classes = [ReadOnlyOrAdmin]
    parser_classes = [MultiPartParser, FormParser]
    
class PublicHeroSectionView(APIView):
    permission_classes = [AllowAny]
    
    def get(self, request):
        hero_sections = HeroSection.objects.filter(status=True).order_by('rank')
        serializer = HeroSectionSerializer(hero_sections, many=True)
        return Response(serializer.data)
    
class AdminLoginView(APIView):
    authentication_classes = []
    permission_classes = []
    
    def post (self, request):
        username = request.data.get("username")
        password = request.data.get("password")
        
        if not username or not password:
            return Response({'error': 'Username and password required'}, status=400)
        
        user = authenticate(username=username, password=password)
        
        if not user:
            return Response({'error': 'Invalid cr400edentials'}, status=400)
        
        if not user.is_superuser:
            return Response({"error": "Access denied. Only admins allowed."}, status=403)
        
        refresh = RefreshToken.for_user(user)
        return Response({
            'message': 'Login successful',
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': {
                'id': user.id,
                'username': user.username,
            }
        }, status=200)
        
class DashboardStatsAPIView(APIView):
    permission_classes = [IsAdminUser]
    
    def get(self, request):
        data = {
            "site_settings": SiteSettings.objects.count(),
            "navigation": Navigation.objects.count(),
            "faq": Faq.objects.count(),
            "blog": Blog.objects.count(),
            "contact": Contact.objects.count(),
            "hero_section": HeroSection.objects.count(),
            "unique_section": UniqueSection.objects.count(),
            "home_statistics": HomeStatistics.objects.count(),
        }
        return Response(data)