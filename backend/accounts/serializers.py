from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import *

class UserCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = UserCategory
        fields =  "__all__"

class GenderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Gender
        fields =  "__all__"

class MaritalStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = MaritalStatus
        fields =  "__all__"

class ReligionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Religion
        fields =  "__all__"
        

class CustomUserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = CustomUser
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'other_name', 'gender', 'user_category', 'password']

    def create(self, validated_data):
        password = validated_data.pop('password', None)
        user = CustomUser(**validated_data)
        if password:
            user.set_password(password)
        else:
            user.set_unusable_password()
        user.is_patient = True
        user.save()
        return user

    def update(self, instance, validated_data):
        password = validated_data.pop('password', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        if password is not None:
            instance.set_password(password)
        instance.save()
        return instance
    

class PatientSerializer(serializers.ModelSerializer):
    user = CustomUserSerializer()

    class Meta:
        model = Patient
        fields = ['id', 'user', 'marital_status', 'religion', 'date_of_birth', 'occupation', 'old_pid']

    def create(self, validated_data):
        """Create User first, then Patient, and set created_by from context."""
        request = self.context['request']

        user_data = validated_data.pop('user')
        password = user_data.pop('password', None)

        user = CustomUser(**user_data)
        if password:
            user.set_password(password)
        else:
            user.set_password("pass")
        user.is_patient = True
        user.save()
        admin_user = CustomUser.objects.get(username='admin')
        patient = Patient.objects.create(user=user, created_by=admin_user, **validated_data)

        return patient

        patient = Patient.objects.create(user=user, created_by=request.user, **validated_data)







