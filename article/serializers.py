from rest_framework import serializers
from .models import Topic,Article
from account.models import User

class TopicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Topic
        fields = ['id','name','slug']

class AuthorSerializer(serializers.ModelSerializer):
    first_name = serializers.SerializerMethodField()
    last_name = serializers.SerializerMethodField()

    def get_first_name(self, obj):
        try:
            return obj.profile.first_name
        except Exception:
            return ''

    def get_last_name(self, obj):
        try:
            return obj.profile.last_name
        except Exception:
            return ''

    class Meta:
        model = User
        fields = ['id', 'email', 'first_name', 'last_name']

class ArticleSerializer(serializers.ModelSerializer):
    author = AuthorSerializer(read_only=True)
    topics = TopicSerializer(many=True,read_only=True)
    topic_ids = serializers.PrimaryKeyRelatedField(
        many=True, queryset = Topic.objects.all(),write_only=True,source='topics'
    )

    class Meta:
        model = Article
        fields = [
            'id','headline','slug','body',
            'author','topics','topic_ids',
            'is_published','pub_date','created_at','updated_at'
        ]

        read_only_fields = ['slug','created_at','updated_at']