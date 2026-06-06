import pytest
import factory
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from article.models import Article,Topic

User = get_user_model()

class UserFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = User

    email = factory.Sequence(lambda n: f"user{n}@example.com")  # type: ignore[attr-defined]
    password = "testpass123"

    @classmethod
    def _create(cls, model_class, *args, **kwargs):
        return model_class.objects.create_user(*args, **kwargs)

class ArticleFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = Article
    headline = factory.Faker("sentence",nb_words=6) # type: ignore
    body = factory.Faker("paragraph") # type: ignore
    author = factory.SubFactory(UserFactory) # type: ignore
    

@pytest.fixture
def api_client():
    return APIClient()

@pytest.fixture
def user(db):
    return UserFactory()

@pytest.fixture
def auth_client(user):
    client = APIClient()
    client.force_authenticate(user=user)
    return client
