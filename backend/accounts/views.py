# from django.shortcuts import render
# from rest_framework.decorators import api_view
from rest_framework.views import APIView
# from rest_framework.generics import CreateAPIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token 
from rest_framework.generics import *
from .models import *
from rest_framework.generics import ListCreateAPIView
from rest_framework import generics
from .serializers import *



class UserCategoryListCreateView(ListCreateAPIView):
    queryset = UserCategory.objects.all()
    serializer_class = UserCategorySerializer


class GenderListCreateView(ListCreateAPIView):
    queryset = Gender.objects.all()
    serializer_class = GenderSerializer


class MaritalStatusListCreateView(ListCreateAPIView):
    queryset = MaritalStatus.objects.all()
    serializer_class = MaritalStatusSerializer


class ReligionListCreateView(ListCreateAPIView):
    queryset = Religion.objects.all()
    serializer_class = ReligionSerializer



class CustomUserView(generics.ListCreateAPIView):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer
    # permission_classes = [IsAuthenticated] 

    def get_serializer_context(self):
        """Pass the request into the context for use in the serializer."""
        context = super().get_serializer_context()
        context['request'] = self.request
        return context








