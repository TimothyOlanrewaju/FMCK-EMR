from django.db import models
from django.contrib.auth.base_user import BaseUserManager
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin



class CustomUserManager(BaseUserManager):
    def create_superuser(self, first_name, last_name, email,  password, **otherfields):
        otherfields.setdefault('is_staff', True)
        otherfields.setdefault('is_superuser', True)
        otherfields.setdefault('is_active', True)

        if otherfields.get('is_staff') is not True:
            raise ValueError('Superuser must be assigned to is_staff = True')
        if otherfields.get('is_superuser') is not True:
            raise ValueError('Superuser must be assigned to is_superuser = True')
        
        return self.create_user(first_name, last_name, email,  password, **otherfields)
        
    def create_user(self, first_name, last_name, email,  password, **otherfields):
        if not email:
            raise ValueError(('You must provide an email address'))
        if not first_name:
            raise ValueError(('You must provide a first name'))
        if not last_name:
            raise ValueError(('You must provide a last name'))
        
        email = self.normalize_email(email)
        user = self.model(first_name=first_name, last_name=last_name, email=email,  **otherfields)
        user.set_password(password)
        user.save()
        return user


class UserCategory(models.Model):
    title = models.CharField(max_length=20)

    def __str__(self):
        return self.title

class Gender(models.Model):
    title = models.CharField(max_length=10)

    def __str__(self):
        return self.title

class MaritalStatus(models.Model):
    title = models.CharField(max_length=20)

    def __str__(self):
        return self.title

class Religion(models.Model):
    title = models.CharField(max_length=20)

    def __str__(self):
        return self.title



class CustomUser(AbstractBaseUser, PermissionsMixin):
    first_name = models.CharField(max_length=200)
    last_name = models.CharField(max_length=200)
    other_name = models.CharField(max_length=100, blank=True, null=True)
    username = models.CharField(max_length=100, unique=True)
    email = models.EmailField(unique=True, blank=True, null=True)
    gender = models.ForeignKey(Gender, on_delete=models.SET_NULL, null=True, blank=True)
    user_category = models.ForeignKey(UserCategory, on_delete=models.CASCADE,null=True, blank=True)

    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = [ 'email','first_name', 'last_name']

    objects = CustomUserManager()

    def __str__(self):
        return f"{self.first_name} {self.last_name}"


class Patient(models.Model):
    STATUS_CHOICES = [('adult', 'Adult'), ('neonate', 'Neonate'), ('child', 'Child'),]
    user = models.OneToOneField( CustomUser, on_delete=models.CASCADE, related_name='patient_profile')
    old_pid = models.CharField(max_length=10, unique=True, blank=True, null=True)
    marital_status = models.ForeignKey(MaritalStatus, on_delete=models.SET_NULL, null=True, blank=True)
    religion = models.ForeignKey(Religion, on_delete=models.SET_NULL, null=True, blank=True)
    date_of_birth = models.DateField(blank=True, null=True)
    age = models.IntegerField(blank=True, null=True)
    phone = models.CharField(max_length=11, blank=True, null=True)
    occupation = models.CharField(max_length=200, blank=True, null=True)
    maturity = models.CharField(max_length=20, choices=STATUS_CHOICES, default='adult')
    created_by = models.ForeignKey( CustomUser, on_delete=models.SET_NULL, null=True,blank=True)
    date_created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user} {self.date_of_birth}"
