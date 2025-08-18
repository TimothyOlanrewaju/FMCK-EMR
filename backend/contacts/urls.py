from django.urls import path
from .import views

urlpatterns = [
    path('residential_address/', views.ResidentialAddressListCreateView.as_view()),
    path('permanent_address/', views.PermanentAddressListCreateView.as_view()),
    path('next_of_kin/', views.NextOfKinListCreateView.as_view()),
    path('state/', views.StateListCreateView.as_view()),
    path('local_goverment/', views.LocalGovernmentAreaListCreateView.as_view()),
]