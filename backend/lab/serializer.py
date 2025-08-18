from rest_framework import serializers
from .models import *


class StatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Status
        fields =  "__all__"

class CompoundTestSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompoundTest
        fields =  "__all__"
   
class TestSerializer(serializers.ModelSerializer):
    test_info = serializers.SerializerMethodField(read_only=True)
    class Meta:
        model = Test
        fields =  "__all__"

    def  get_test_info(self, obj):
        return { 'compound_id':obj.compound_id.title}       
                
class TestRequestSerializer(serializers.ModelSerializer):
    test_request_info = serializers.SerializerMethodField(read_only=True)
    class Meta:
        model = TestRequest
        fields =  "__all__"

    def  get_test_request_info(self, obj):
        return {
            'patent_id':obj.patent_id.first_name,
            'test_id':obj.test_id.title,
            'status':obj.status.title,
            'requested_by':obj.requested_by.first_name,
        }       
        
class TestResultSerializer(serializers.ModelSerializer):
    test_result_info = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = TestResult
        fields =  "__all__"

    def  get_test_result_info(self, obj):
        return {
            'requested_id':obj.requested_id.notes,
            'result':obj.result.title,
            'prepared_by':obj.prepared_by.first_name,
           
        }       
