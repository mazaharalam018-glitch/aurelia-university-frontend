from rest_framework import generics, permissions, status, serializers
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.throttling import AnonRateThrottle
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .models import Lead, NewsletterSubscriber
from .serializers import LeadSerializer, NewsletterSerializer, RegisterSerializer, UserSerializer

class LeadThrottle(AnonRateThrottle): scope = 'lead'
class NewsletterThrottle(AnonRateThrottle): scope = 'newsletter'
class AuthThrottle(AnonRateThrottle): scope = 'auth'

class LeadCreateView(generics.CreateAPIView):
    queryset = Lead.objects.all()
    serializer_class = LeadSerializer
    permission_classes = [permissions.AllowAny]
    throttle_classes = [LeadThrottle]

class NewsletterCreateView(generics.CreateAPIView):
    queryset = NewsletterSubscriber.objects.all()
    serializer_class = NewsletterSerializer
    permission_classes = [permissions.AllowAny]
    throttle_classes = [NewsletterThrottle]
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({'detail': 'Subscription saved.'}, status=status.HTTP_201_CREATED)

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]
    throttle_classes = [AuthThrottle]
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response({'id': user.id, 'email': user.email, 'detail': 'Account created. Sign in to continue.'}, status=status.HTTP_201_CREATED)

class EmailLoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, trim_whitespace=False)
    def validate(self, attrs):
        email = attrs['email'].lower().strip()
        user = authenticate(request=self.context.get('request'), username=email, password=attrs['password'])
        if not user or not user.is_active:
            raise serializers.ValidationError('Email or password is incorrect.')
        refresh = RefreshToken.for_user(user)
        return {'access': str(refresh.access_token), 'refresh': str(refresh)}

class EmailTokenObtainPairView(generics.GenericAPIView):
    serializer_class = EmailLoginSerializer
    permission_classes = [permissions.AllowAny]
    throttle_classes = [AuthThrottle]
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(serializer.validated_data, status=status.HTTP_200_OK)

class MeView(generics.RetrieveAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_object(self): return self.request.user

class HealthView(APIView):
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    def get(self, request): return Response({'status': 'ok', 'service': 'aurelia-api'})
