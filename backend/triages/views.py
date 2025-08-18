from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import Triage
from .serializers import TriageSerializer

class TriageListCreateView(generics.ListCreateAPIView):
    queryset = Triage.objects.all()
    serializer_class = TriageSerializer
    
class TriageRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Triage.objects.all()
    serializer_class = TriageSerializer





