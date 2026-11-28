from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework import serializers
from .models import Lead, NewsletterSubscriber
User = get_user_model()
PROGRAMS = [
 'Engineering & Technology', 'Business & Management', 'Design & Creative Arts',
 'Science & Research', 'Health & Life Sciences', 'Global Studies',
]

class LeadSerializer(serializers.ModelSerializer):
    kind = serializers.ChoiceField(choices=Lead.Kind.choices)
    website = serializers.CharField(required=False, allow_blank=True, write_only=True, max_length=200)
    class Meta:
        model = Lead
        fields = ['id','kind','name','email','phone','program','level','preferred_date','preferred_time','message','website','created_at']
        read_only_fields = ['id','created_at']
    def validate_website(self, value):
        if value.strip(): raise serializers.ValidationError('Invalid submission.')
        return value
    def validate_name(self, value):
        value = ' '.join(value.split())
        if len(value) < 2: raise serializers.ValidationError('Please enter your full name.')
        return value
    def validate_phone(self, value):
        value = value.strip()
        digits = ''.join(c for c in value if c.isdigit())
        if not 8 <= len(digits) <= 15: raise serializers.ValidationError('Enter a valid phone number.')
        return value
    def validate_program(self, value):
        if value not in PROGRAMS: raise serializers.ValidationError('Choose a valid program.')
        return value
    def validate(self, attrs):
        if attrs.get('kind') == Lead.Kind.TOUR:
            date = attrs.get('preferred_date')
            if not date: raise serializers.ValidationError({'preferred_date': 'Choose a preferred campus visit date.'})
            if date < timezone.localdate(): raise serializers.ValidationError({'preferred_date': 'Visit date cannot be in the past.'})
            if not attrs.get('preferred_time'): raise serializers.ValidationError({'preferred_time': 'Choose a preferred visit time.'})
        return attrs
    def create(self, validated_data):
        validated_data.pop('website', None)
        validated_data['email'] = validated_data['email'].lower().strip()
        return super().create(validated_data)

class NewsletterSerializer(serializers.ModelSerializer):
    email = serializers.EmailField()
    class Meta:
        model = NewsletterSubscriber
        fields = ['email']
    def validate_email(self, value): return value.lower().strip()
    def create(self, validated_data):
        obj, _ = NewsletterSubscriber.objects.update_or_create(email=validated_data['email'], defaults={'is_active': True})
        return obj

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=12, trim_whitespace=False, style={'input_type':'password'})
    email = serializers.EmailField()
    class Meta:
        model = User
        fields = ['id','email','password','first_name','last_name']
        read_only_fields = ['id']
    def validate_email(self, value):
        value = value.lower().strip()
        if User.objects.filter(username=value).exists(): raise serializers.ValidationError('An account with this email already exists.')
        return value
    def validate_password(self, value):
        from django.contrib.auth.password_validation import validate_password
        validate_password(value)
        return value
    def create(self, validated_data):
        email = validated_data.pop('email')
        password = validated_data.pop('password')
        user = User(username=email, email=email, **validated_data)
        user.set_password(password)
        user.save()
        return user

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id','email','first_name','last_name','date_joined']
        read_only_fields = fields
