from rest_framework import viewsets
from .models import MedicalReport
from .serializers import MedicalReportSerializer


class MedicalReportViewSet(viewsets.ModelViewSet):

    queryset = MedicalReport.objects.all().order_by('-created_at')
    serializer_class = MedicalReportSerializer
    def perform_destroy(self, instance):
        if instance.file:
            instance.file.delete(save=False)

        instance.delete()