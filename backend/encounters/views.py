from rest_framework import viewsets
from rest_framework import generics
from .models import Encounter, Transfer
from .serializers import EncounterSerializer, TransferSerializer
from rest_framework.permissions import IsAuthenticated

class EncounterListCreateView(generics.ListCreateAPIView):
    queryset = Encounter.objects.all()
    serializer_class = EncounterSerializer
    


class TransferListCreateView(generics.ListCreateAPIView):
    queryset = Transfer.objects.all()
    serializer_class = TransferSerializer


