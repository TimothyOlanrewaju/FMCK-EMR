from django.shortcuts import render
from rest_framework.generics import *
from rest_framework import status
from .models import *
from .serializer import *


class StatusListCreateView(ListCreateAPIView):
    queryset = Status.objects.all()
    serializer_class = StatusSerializer

class CompoundTestListCreateView(ListCreateAPIView):
    queryset = CompoundTest.objects.all()
    serializer_class = CompoundTestSerializer

class TestListCreateView(ListCreateAPIView):
    queryset = Test.objects.all()
    serializer_class = TestSerializer

class TestRequestListCreateView(ListCreateAPIView):
    queryset = TestRequest.objects.all()
    serializer_class = TestRequestSerializer
    
class TestResultListCreateView(ListCreateAPIView):
    queryset = TestResult.objects.all()
    serializer_class = TestResultSerializer