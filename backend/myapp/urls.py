from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()

router.register("site-settings", SiteSettingsView)
router.register("navigation-section", NavigationSectionView)
router.register("navigation", NavigationView)
router.register("faq", FaqView)
router.register("blog", BlogView)
router.register("contact", ContactView)
router.register("hero-section", HeroSectionView)
router.register("unique-section", UniqueSectionView)
router.register("home-statistics", HomeStatisticsView)

urlpatterns = [
    path('', include(router.urls)),
    path('admin-login', AdminLoginView.as_view(), name='admin-login'),
    path('dashboard-stats', DashboardStatsAPIView.as_view(), name='dashboard-stats'),
    path('get-hero-sections', PublicHeroSectionView.as_view(), name='get-hero-sections'),
]
