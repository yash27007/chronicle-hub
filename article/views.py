from rest_framework import viewsets
from rest_framework.decorators import action
from .models import Topic, Article
from rest_framework import viewsets, permissions
from rest_framework.response import Response
from .serializers import TopicSerializer, ArticleSerializer

class TopicViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Topic.objects.all()
    serializer_class = TopicSerializer
    lookup_field = 'slug'

class ArticleViewSet(viewsets.ModelViewSet):
    serializer_class = ArticleSerializer
    lookup_field = 'slug'

    def get_queryset(self):
        qs = Article.objects.select_related('author', 'author__profile').prefetch_related('topics').order_by('-created_at')
        # ?author=me → return only the authenticated user's articles (dashboard)
        if self.request.GET.get('author') == 'me' and self.request.user.is_authenticated:
            return qs.filter(author=self.request.user)
        # Default list: only published articles (so drafts are never exposed publicly)
        if self.action == 'list':
            return qs.filter(is_published=True)
        return qs
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)
    
    @action(detail=True, methods=['post'],
  permission_classes=[permissions.IsAuthenticated])
    def publish(self,request,slug=None):
        article = self.get_object()
        article.is_published = True
        article.save()
        return Response(ArticleSerializer(article).data)