from django.db import models
from accounts.models import *   


class Triage(models.Model):
    pid = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    temp = models.FloatField(verbose_name="Temperature (°C)")
    weight = models.FloatField(verbose_name="Weight (kg)")
    height = models.FloatField(verbose_name="Height (cm)")
    bp = models.CharField(max_length=7, verbose_name="Blood Pressure")
    spo2 = models.FloatField(verbose_name="SpO2 (%)")
    pulse = models.FloatField(verbose_name="Pulse (bpm)")
    date_recorded = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Triage for {self.pid} on {self.date_recorded.strftime('%Y-%m-%d %H:%M')}"



