from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone
from datetime import timedelta
from django.conf import settings
from accounts.models import *


class Clinic(models.Model):
    title = models.CharField(max_length=100)

class Ward(models.Model):
    title = models.CharField(max_length=100)

class Encounter(models.Model):
    # visit_id = models.IntegerField(default=0)
    send_by = models.ForeignKey(CustomUser, on_delete=models.SET_NULL, null=True, blank= True, related_name='sent_encounters')
    send_to = models.ForeignKey(Clinic, on_delete=models.SET_NULL, null=True, blank=True)
    date_created = models.DateTimeField(auto_now_add=True)
    patient = models.ForeignKey(Patient, on_delete=models.SET_NULL, null=True, blank=True, related_name='encounter_patient')
    visit_status = models.BooleanField(default=True)  # 1 or 0: True/False
    is_inpatient = models.BooleanField(default=False)

    def auto_reset_visit_id(self):
        if not self.is_inpatient:
            if timezone.now() - self.date_created >= timedelta(days=7):
                self.visit_id = 0
                self.save()

class Transfer(models.Model):
    visit = models.ForeignKey(Encounter, on_delete=models.SET_NULL, null= True, blank=True)
    transferred_by = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    date_created = models.DateTimeField(auto_now_add=True)
    in_patient_transfer = models.ForeignKey(Ward, on_delete=models.CASCADE, null=True, blank=True)
    out_patient_transfer = models.ForeignKey(Clinic, on_delete=models.CASCADE, null=True, blank=True)

    
    def __str__(self):
        return self.visit