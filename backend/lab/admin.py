from django.contrib import admin
from .models import *
# Register your models here.

admin.site.register(Status)
admin.site.register(CompoundTest)
admin.site.register(Test)
admin.site.register(TestRequest)
admin.site.register(TestResult)
