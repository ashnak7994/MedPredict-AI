from rest_framework.routers import DefaultRouter
from .api_views import MedicalReportViewSet

router = DefaultRouter()

router.register(
    r'medical-reports',
    MedicalReportViewSet,
    basename='medical-report'
)

urlpatterns = router.urls