from django.shortcuts import render, redirect, get_object_or_404
from .models import MedicalReport
from .forms import MedicalReportForm


# Existing pages

def home(request):
    return render(request, 'home.html')


def about(request):
    return render(request, 'about.html')


def contact(request):
    return render(request, 'contact.html')


# READ: Display all medical reports

def report_list(request):
    reports = MedicalReport.objects.all().order_by('-created_at')

    return render(request, 'medical_reports/report_list.html', {
        'reports': reports
    })


# CREATE: Add a new medical report

def report_create(request):
    if request.method == 'POST':
        form = MedicalReportForm(request.POST)

        if form.is_valid():
            form.save()
            return redirect('report-list')
    else:
        form = MedicalReportForm()

    return render(request, 'medical_reports/report_form.html', {
        'form': form,
        'title': 'Add Medical Report'
    })


# UPDATE: Edit an existing report

def report_update(request, pk):
    report = get_object_or_404(MedicalReport, pk=pk)

    if request.method == 'POST':
        form = MedicalReportForm(request.POST, instance=report)

        if form.is_valid():
            form.save()
            return redirect('report-list')
    else:
        form = MedicalReportForm(instance=report)

    return render(request, 'medical_reports/report_form.html', {
        'form': form,
        'title': 'Edit Medical Report'
    })


# DELETE: Delete a report

def report_delete(request, pk):
    report = get_object_or_404(MedicalReport, pk=pk)

    if request.method == 'POST':
        report.delete()
        return redirect('report-list')

    return render(request, 'medical_reports/report_confirm_delete.html', {
        'report': report
    })


# DETAILS: Display one report

def report_detail(request, pk):
    report = get_object_or_404(MedicalReport, pk=pk)

    return render(request, 'medical_reports/report_detail.html', {
        'report': report
    })
