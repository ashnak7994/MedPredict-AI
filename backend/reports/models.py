from django.db import models


class MedicalReport(models.Model):
    patient_name = models.CharField(max_length=100)
    report_title = models.CharField(max_length=200)
    report_type = models.CharField(max_length=100)
    report_date = models.DateField()
    description = models.TextField(blank=True)
    file = models.FileField(
    upload_to='medical_reports/',
    blank=True,
    null=True
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.report_title

# Create your models here.
