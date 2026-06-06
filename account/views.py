from django.http import JsonResponse
from allauth.socialaccount.adapter import get_adapter as get_socialaccount_adapter
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['email'] = user.email
        return token


class EmailTokenObtainPairView(TokenObtainPairView):
    serializer_class = EmailTokenObtainPairSerializer


def google_oauth_init(request):
    """
    Browser navigates here via window.location.href.
    We call provider.redirect() directly (same as the headless POST endpoint)
    so the session is set on the BROWSER — no cross-site session issue.
    """
    callback_url = request.GET.get("next", "http://localhost:3000/auth/callback")
    provider = get_socialaccount_adapter().get_provider(request, "google")
    return provider.redirect(request, "login", next_url=callback_url, headless=True)


def social_token(request):
    """Exchange an allauth session (set after Google OAuth) for a JWT pair."""
    if not request.user.is_authenticated:
        return JsonResponse({"error": "not authenticated"}, status=401)
    refresh = RefreshToken.for_user(request.user)
    refresh['email'] = request.user.email
    return JsonResponse({
        "access": str(refresh.access_token),
        "refresh": str(refresh),
    })
