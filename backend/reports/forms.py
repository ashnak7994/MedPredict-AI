from django import forms
from .models import MedicalReport


class MedicalReportForm(forms.ModelForm):

    class Meta:
        model = MedicalReport
        fields = [
            'patient_name',
            'report_title',
            'report_type',
            'report_date',
            'description'
        ]

        widgets = {
            'report_date': forms.DateInput(
                attrs={'type': 'date'}
            ),
        }