from rest_framework import serializers
from .models import MedicalReport
import os


class MedicalReportSerializer(serializers.ModelSerializer):

    class Meta:
        model = MedicalReport
        fields = '__all__'

    def validate_file(self, value):

        allowed_extensions = ['.pdf', '.jpg', '.jpeg', '.png']

        file_extension = os.path.splitext(value.name)[1].lower()

        if file_extension not in allowed_extensions:
            raise serializers.ValidationError(
                "Only PDF, JPG, JPEG and PNG files are allowed."
            )

        if value.size > 10 * 1024 * 1024:
            raise serializers.ValidationError(
                "File size must not exceed 10 MB."
            )

        return value