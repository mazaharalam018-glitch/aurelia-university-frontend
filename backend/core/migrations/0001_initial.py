from django.db import migrations, models

class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(name='Lead', fields=[
            ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
            ('kind', models.CharField(choices=[('application','Application enquiry'),('tour','Campus tour')], max_length=20)),
            ('name', models.CharField(max_length=120)),
            ('email', models.EmailField(db_index=True, max_length=254)),
            ('phone', models.CharField(max_length=24)),
            ('program', models.CharField(max_length=120)),
            ('level', models.CharField(blank=True, max_length=32)),
            ('preferred_date', models.DateField(blank=True, null=True)),
            ('preferred_time', models.CharField(blank=True, max_length=20)),
            ('message', models.TextField(blank=True, max_length=2000)),
            ('status', models.CharField(db_index=True, default='new', max_length=20)),
            ('created_at', models.DateTimeField(auto_now_add=True, db_index=True)),
        ], options={'ordering':['-created_at']}),
        migrations.CreateModel(name='NewsletterSubscriber', fields=[
            ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
            ('email', models.EmailField(max_length=254, unique=True)),
            ('is_active', models.BooleanField(default=True)),
            ('subscribed_at', models.DateTimeField(auto_now_add=True)),
        ]),
    ]
