from rest_framework import serializers
from .models import State, LocalGovernmentArea, ResidentialAddress, PermanentAddress, NextOfKin
from accounts.models import *
from django_countries.serializers import CountryFieldMixin







class StateSerializer(serializers.ModelSerializer):
    class Meta:
        model = State
        fields = '__all__'

class LocalGovernmentAreaSerializer(serializers.ModelSerializer):
    state = StateSerializer(read_only=True)
    state_id = serializers.PrimaryKeyRelatedField(
        queryset=State.objects.all(), source='state', write_only=True, allow_null=True
    )

    class Meta:
        model = LocalGovernmentArea
        fields = ['id', 'title', 'state', 'state_id']

class ResidentialAddressSerializer(CountryFieldMixin, serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)  # Returns username
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=CustomUser.objects.all(), source='user', write_only=True, allow_null=True
    )
    state_of_origin = StateSerializer(read_only=True)
    state_of_origin_id = serializers.PrimaryKeyRelatedField(
        queryset=State.objects.all(), source='state_of_origin', write_only=True, allow_null=True
    )
    local_government_area = LocalGovernmentAreaSerializer(read_only=True)
    local_government_area_id = serializers.PrimaryKeyRelatedField(
        queryset=LocalGovernmentArea.objects.all(), source='local_government_area', write_only=True, allow_null=True
    )

    class Meta:
        model = ResidentialAddress
        fields = [
            'id', 'user', 'user_id', 'phone1', 'phone2', 'country', 'national_id',
            'state_of_origin', 'state_of_origin_id', 'local_government_area', 'local_government_area_id',
            'address', 'town'
        ]

class PermanentAddressSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=CustomUser.objects.all(), source='user', write_only=True, allow_null=True
    )
    state_of_residence = StateSerializer(read_only=True)
    state_of_residence_id = serializers.PrimaryKeyRelatedField(
        queryset=State.objects.all(), source='state_of_residence', write_only=True, allow_null=True
    )
    local_government_area_of_residence = LocalGovernmentAreaSerializer(read_only=True)
    local_government_area_of_residence_id = serializers.PrimaryKeyRelatedField(
        queryset=LocalGovernmentArea.objects.all(), source='local_government_area_of_residence', write_only=True, allow_null=True
    )

    class Meta:
        model = PermanentAddress
        fields = [
            'id', 'user', 'user_id', 'address', 'state_of_residence', 'state_of_residence_id',
            'local_government_area_of_residence', 'local_government_area_of_residence_id', 'town'
        ]

class NextOfKinSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=CustomUser.objects.all(), source='user', write_only=True, allow_null=True
    )

    class Meta:
        model = NextOfKin
        fields = ['id', 'user', 'user_id', 'full_names', 'phone_no', 'address', 'email']



## Sir Chuks serializers


class StateSerializer(serializers.ModelSerializer):
        class Meta:
            model = State
            fields = '__all__'

class LocalGovernmentAreaSerializer(serializers.ModelSerializer):
        class Meta:
            model = LocalGovernmentArea
            fields = '__all__'

class ResidentialAddressSerializer(serializers.ModelSerializer):
    get_user_residential = serializers.SerializerMethodField(read_only=True)
    
    class Meta:
            model = ResidentialAddress
            fields = '__all__'

    def get_user_residential(self,obj):
         return{
             'state_of_origin':obj.state_of_origin.title,
             'local_government_area':obj.local_government_area.title
         }
         
         
         
class PermanentAddressSerializer(serializers.ModelSerializer):
    get_user_permanentAddress = serializers.SerializerMethodField(read_only=True)
    class Meta:
        model = PermanentAddress
        fields = '__all__'
        
        
        def get_user_permanentAddress(self,obj):
         return{
             'state_of_residence':obj.state_of_residence.title,
             'local_government_area_of_residence':obj.local_government_area_of_residence.title
         }
                


class NextOfKinSerializer(serializers.ModelSerializer):
        class Meta:
            model = NextOfKin
            fields = '__all__'




