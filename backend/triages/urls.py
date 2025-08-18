from django.urls import path
from .views import *

urlpatterns = [
    path('triages/', TriageListCreateView.as_view(), name='triage-list-create'),
    path('triages/<int:pk>/', TriageRetrieveUpdateDestroyView.as_view(), name='triage-detail'),
]
