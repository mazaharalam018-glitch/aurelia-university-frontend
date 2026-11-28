from django.conf import settings
from django.db import models

class Lead(models.Model):
    class Kind(models.TextChoices):
        APPLICATION = 'application', 'Application enquiry'
        TOUR = 'tour', 'Campus tour'
    kind = models.CharField(max_length=20, choices=Kind.choices)
    name = models.CharField(max_length=120)
    email = models.EmailField(db_index=True)
    phone = models.CharField(max_length=24)
    program = models.CharField(max_length=120)
    level = models.CharField(max_length=32, blank=True)
    preferred_date = models.DateField(null=True, blank=True)
    preferred_time = models.CharField(max_length=20, blank=True)
    message = models.TextField(blank=True, max_length=2000)
    status = models.CharField(max_length=20, default='new', db_index=True)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    class Meta:
        ordering = ['-created_at']
    def __str__(self):
        return f'{self.get_kind_display()}: {self.name} ({self.email})'

class NewsletterSubscriber(models.Model):
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return self.email
