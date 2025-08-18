from django.shortcuts import render

# Create your views here.
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view
from .serializers import *
from rest_framework import generics
import json
from datetime import datetime
from .models import *
from accounts.models import *


#### sir Chuks serializers

class ResidentialAddressListCreateView(generics.ListCreateAPIView):
    queryset = ResidentialAddress.objects.all()
    serializer_class = ResidentialAddressSerializer

class PermanentAddressListCreateView(generics.ListCreateAPIView):
    queryset = PermanentAddress.objects.all()
    serializer_class = PermanentAddressSerializer



class NextOfKinListCreateView(generics.ListCreateAPIView):
    queryset = NextOfKin.objects.all()
    serializer_class = NextOfKinSerializer

class StateListCreateView(generics.ListCreateAPIView):
    queryset = State.objects.all()
    serializer_class = StateSerializer

class LocalGovernmentAreaListCreateView(generics.ListCreateAPIView):
    queryset = LocalGovernmentArea.objects.all()
    serializer_class = LocalGovernmentAreaSerializer


