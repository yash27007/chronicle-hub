from django.db import models
from django.utils.text import slugify
from django.conf import settings
from django.utils import timezone
# Create your models here.

class Topic(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True,blank=True)

    def save(self,*args,**kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args,**kwargs)
    def __str__(self) -> str:
        return self.name

class Article(models.Model):
    headline = models.CharField(max_length=100)
    body = models.TextField()
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='articles'
    )
    topics = models.ManyToManyField(Topic,related_name='articles',blank=True)
    slug = models.SlugField(unique=True,blank=True)
    is_published = models.BooleanField(default=False)
    pub_date = models.DateTimeField(null=True,blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self,*args,**kwargs):
        if not self.slug:
            self.slug = slugify(self.headline)
        if self.is_published and not self.pub_date:
            self.pub_date = timezone.now()
        super().save(*args,**kwargs)

    def __str__(self) -> str:
        return self.headline