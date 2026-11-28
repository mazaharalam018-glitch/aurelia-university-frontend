from django.contrib import admin
from .models import Lead, NewsletterSubscriber

@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ('name','email','kind','program','status','created_at')
    list_filter = ('kind','status','program','created_at')
    search_fields = ('name','email','phone','program')
    readonly_fields = ('created_at',)
    list_per_page = 50

@admin.register(NewsletterSubscriber)
class NewsletterAdmin(admin.ModelAdmin):
    list_display = ('email','is_active','subscribed_at')
    list_filter = ('is_active','subscribed_at')
    search_fields = ('email',)
