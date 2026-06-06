from django.db import models
from django.conf import settings

class Profile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    first_name = models.CharField(max_length=100, blank=True)
    last_name = models.CharField(max_length=100, blank=True)
    bio = models.TextField(blank=True)
    instagram_url = models.CharField(max_length=200, blank=True)
    twitter_url = models.CharField(max_length=200, blank=True)

    def __str__(self) -> str:
        return f"{self.user.email}'s Profile"
