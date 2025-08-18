from django.db import models
from accounts.models import *
# Create your models here.

class Status(models.Model):
    title = models.CharField(max_length=20)
    def __str__(self):
        return self.title
    
class CompoundTest(models.Model):
    title = models.CharField(max_length=50)

    def __str__(self):
        return self.title
    
class Test(models.Model):
    title = models.CharField(max_length=50)
    compound = models.ForeignKey(CompoundTest,on_delete=models.SET_NULL, null=True)

    def __str__(self):
        return self.title
    
class TestRequest(models.Model):
    patent = models.ForeignKey(CustomUser,on_delete=models.CASCADE)
    test = models.ForeignKey(Test,on_delete=models.SET_NULL, null=True)
    notes = models.TextField()
    requested_by = models.ForeignKey(CustomUser,on_delete=models.CASCADE,related_name='test_request')
    date_created = models.DateTimeField(auto_now_add=True)
    status = models.ForeignKey(Status,on_delete=models.CASCADE,  default='pending')

    def __str__(self):
        return self.patent
    

class TestResult(models.Model):
    requested = models.ForeignKey(TestRequest,on_delete=models.SET_NULL, null=True)
    result = models.TextField()
    prepared_by = models.ForeignKey(CustomUser,on_delete=models.CASCADE,related_name='test_rerult')
    verified_by = models.ForeignKey(CustomUser,on_delete=models.CASCADE)
    date_created = models.DateTimeField(auto_now_add=True)
   
    def __str__(self):
        return self.requested

