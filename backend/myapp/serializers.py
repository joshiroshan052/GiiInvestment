from rest_framework import serializers
from django.core.validators import EmailValidator
from rest_framework.exceptions import ValidationError
from .models import *
import phonenumbers
from phonenumbers.phonenumberutil import NumberParseException

class SiteSettingsSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    
    class Meta:
        model = SiteSettings
        fields = ['id','name', 'key','title','type','text','description','image', 'url','created_at','updated_at']
        read_only_fields = ['created_at', 'updated_at']
    
    def get_image(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None

class NavigationSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = NavigationSection
        fields = '__all__'

class NavigationSerializer(serializers.ModelSerializer):
    section_name = serializers.CharField(source='section.name', read_only=True)
    class Meta:
        model = Navigation
        fields = ['id', 'section','section_name', 'name', 'slug', 'url', 'type', 'rank', 'status', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']

class FaqSerializer(serializers.ModelSerializer):
    class Meta:
        model = Faq
        fields = [
            'id', 'question', 'answer', 'rank', 'status',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']

    def validate_question(self, value):
        instance = getattr(self, 'instance', None)
        if Faq.objects.filter(question=value).exclude(pk=instance.pk if instance else None).exists():
            raise serializers.ValidationError("A FAQ with this question already exists.")
        return value

class BlogSerializer(serializers.ModelSerializer):
    class Meta:
        model = Blog
        fields = [
            'id', 'title', 'description', 'content', 'rank', 'status',
            'read_time', 'meta_title', 'meta_description', 'meta_keywords',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']

    def validate_title(self, value):
        instance = getattr(self, 'instance', None)
        if Blog.objects.filter(title=value).exclude(pk=instance.pk if instance else None).exists():
            raise serializers.ValidationError("A blog with this title already exists.")
        return value

class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = ['id', 'name', 'email', 'phone', 'subject', 'message']

    def validate_phone(self, value):
        if value:  # Only validate if phone is provided
            try:
                parsed_number = phonenumbers.parse(value, None)
                if not phonenumbers.is_valid_number(parsed_number):
                    raise serializers.ValidationError("Invalid phone number.")
            except NumberParseException:
                raise serializers.ValidationError("Invalid phone number format.")
        return value

    def validate_email(self, value):
        """Ensure email is provided and valid"""
        if not value:
            raise serializers.ValidationError("Email is required.")
        email_validator = EmailValidator()
        try:
            email_validator(value)
        except ValidationError:
            raise serializers.ValidationError("Enter a valid email address.")
        return value

class HeroSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroSection
        fields = [
            'id', 'title', 'subtitle', 'description', 'image', 'button_text',
            'rank', 'status', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']

    def validate_title(self, value):
        instance = getattr(self, 'instance', None)
        if HeroSection.objects.filter(title=value).exclude(pk=instance.pk if instance else None).exists():
            raise serializers.ValidationError("A Hero Section with this title already exists.")
        return value

class UniqueSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = UniqueSection
        fields = [
            'id', 'title', 'sub_title', 'description', 'image_1', 'image_2'
        ]

    def validate_title(self, value):
        instance = getattr(self, 'instance', None)
        if UniqueSection.objects.filter(title=value).exclude(pk=instance.pk if instance else None).exists():
            raise serializers.ValidationError("A Unique Section with this title already exists.")
        return value

    def validate_sub_title(self, value):
        instance = getattr(self, 'instance', None)
        if UniqueSection.objects.filter(sub_title=value).exclude(pk=instance.pk if instance else None).exists():
            raise serializers.ValidationError("A Unique Section with this sub title already exists.")
        return value

class HomeStatisticsSerializer(serializers.ModelSerializer):
    background_image = serializers.ImageField(required=False, allow_null=True, use_url=True)
    
    class Meta:
        model = HomeStatistics
        fields = [
            'id', 'title', 'background_image', 'stats', 'features',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        if instance.background_image:
            request = self.context.get('request')
            if request:
                representation['background_image'] = request.build_absolute_uri(instance.background_image.url)
        return representation
