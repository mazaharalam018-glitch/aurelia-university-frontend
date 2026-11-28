from django.urls import path
from .views import LeadCreateView, NewsletterCreateView
urlpatterns = [
 path('leads/', LeadCreateView.as_view(), name='lead-create'),
 path('newsletter/', NewsletterCreateView.as_view(), name='newsletter-create'),
]
