from django.urls import path
from . import views

urlpatterns = [
    # Existing pages
    path('', views.home, name='home'),
    path('home/', views.home, name='home-page'),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),

    # Medical report CRUD
    path('medical-reports/', views.report_list, name='report-list'),
    path('medical-reports/add/', views.report_create, name='report-create'),
    path('medical-reports/<int:pk>/', views.report_detail, name='report-detail'),
    path('medical-reports/<int:pk>/edit/', views.report_update, name='report-update'),
    path('medical-reports/<int:pk>/delete/', views.report_delete, name='report-delete'),
]