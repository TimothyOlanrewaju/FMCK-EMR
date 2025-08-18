from django.urls import path
from .import views

urlpatterns = [
    path('encounters/', views.EncounterListCreateView.as_view()),
    path('transfer/', views.TransferListCreateView.as_view()),
    
]

 