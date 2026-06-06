import pytest
from article.models import Article, Topic
from conftest import ArticleFactory,UserFactory

@pytest.mark.django_db
def test_article_list(api_client):
    ArticleFactory.create_batch(3)
    response = api_client.get('/api/articles/')
    assert response.status_code == 200
    assert len(response.data) ==3

@pytest.mark.django_db
def test_create_article_unauthenticated(api_client):
    payload = {"headline":"Test","body":"Some Content"}
    response = api_client.post('/api/articles/',payload)
    assert response.status_code == 401

@pytest.mark.django_db
def test_create_article_authenticated(auth_client):
    payload = {"headline":"My Article","body":"Some content"}
    response = auth_client.post('/api/articles/',payload)
    assert response.status_code == 201

@pytest.mark.django_db
def test_publish_profile(auth_client):
    article = ArticleFactory()
    response = auth_client.post(f"/api/articles/{article.slug}/publish/")
    assert response.status_code == 200
    article.refresh_from_db()
    assert article.is_published
    assert article.is_published is True
    assert article.pub_date is not None

@pytest.mark.django_db
def test_get_profile(auth_client):
    response = auth_client.get('/api/profile/')
    assert response.status_code == 200
    assert 'bio' in response.data

@pytest.mark.django_db
def test_signup(api_client):
    payload = {
        "email": "newuser@example.com",
        "password":"StrongPass123!"
    }

    response = api_client.post("/api/auth/app/v1/auth/signup",payload,format="json")
    assert response.status_code == 200