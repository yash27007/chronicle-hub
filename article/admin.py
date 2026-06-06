from django.contrib import admin

# Register your models here.
from .models import Article,Topic

class TopicAdmin(admin.ModelAdmin):
    prepopulated_fields = {'slug':('name',)}

class ArticleAdmin(admin.ModelAdmin):
    prepopulated_fields = {'slug':('headline',)}


admin.site.register(Article,ArticleAdmin)
admin.site.register(Topic,TopicAdmin)