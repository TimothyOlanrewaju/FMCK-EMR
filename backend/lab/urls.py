from django.urls import path
from .import views

urlpatterns = [
    path('status/',views.StatusListCreateView.as_view()),
    path('compound_test/',views.CompoundTestListCreateView.as_view()),
    path('test/',views.TestListCreateView.as_view()),
    path('test_request/',views.TestRequestListCreateView.as_view()),
    path('test_result/',views.TestResultListCreateView.as_view()),
]