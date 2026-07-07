from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ShortURLViewSet, redirect_short_url

router = DefaultRouter()
router.register(r'urls', ShortURLViewSet, basename='shorturl')

urlpatterns = [
    path('api/', include(router.urls)),
    path('<str:short_code>/', redirect_short_url, name='redirect'),
]