from django.db import transaction
from rest_framework import mixins, status, viewsets
from rest_framework.authtoken.models import Token
from rest_framework.decorators import action
from rest_framework.generics import RetrieveAPIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .models import BusinessProfile, CashierProfile, CreatorProfile
from .permissions import IsBusiness, IsBusinessOrCreator
from .serializers import (
    PROFILE_SERIALIZERS,
    BusinessProfileSerializer,
    BusinessRegisterSerializer,
    CashierCreateSerializer,
    CashierProfileSerializer,
    CreatorPublicSerializer,
    CreatorRegisterSerializer,
    LoginSerializer,
    UserSerializer,
)


def token_response(user, status_code=status.HTTP_200_OK):
    token, _ = Token.objects.get_or_create(user=user)
    return Response({"token": token.key, "user": UserSerializer(user).data}, status=status_code)


class PublicAuthView(APIView):
    """Base for sign-up and login: open to anyone, rate limited, and ignores
    any stale token the browser may still be sending."""

    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]


class RegisterView(PublicAuthView):
    throttle_scope = "register"
    serializer_class = None  # set by the subclasses below

    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return token_response(user, status.HTTP_201_CREATED)


class RegisterBusinessView(RegisterView):
    serializer_class = BusinessRegisterSerializer


class RegisterCreatorView(RegisterView):
    serializer_class = CreatorRegisterSerializer


class LoginView(PublicAuthView):
    throttle_scope = "login"

    def post(self, request):
        serializer = LoginSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        return token_response(serializer.validated_data["user"])


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        if request.auth is not None and hasattr(request.auth, "delete"):
            request.auth.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class MeView(APIView):
    """GET your account and profile. PATCH to update your profile."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)

    def patch(self, request):
        profile = request.user.profile
        if profile is None:
            return Response(
                {"detail": "This account has no profile."}, status=status.HTTP_404_NOT_FOUND
            )
        serializer = PROFILE_SERIALIZERS[request.user.role](
            profile, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(UserSerializer(request.user).data)


class CashierViewSet(
    mixins.ListModelMixin, mixins.CreateModelMixin, viewsets.GenericViewSet
):
    """A business creates and manages the cashier accounts for its own shop."""

    permission_classes = [IsBusiness]
    serializer_class = CashierProfileSerializer

    def get_queryset(self):
        return (
            CashierProfile.objects.filter(business=self.request.user.business_profile)
            .select_related("user", "business")
            .order_by("-created_at", "-id")
        )

    def create(self, request, *args, **kwargs):
        serializer = CashierCreateSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        cashier = serializer.save()
        return Response(CashierProfileSerializer(cashier).data, status=status.HTTP_201_CREATED)

    def _set_active(self, active):
        cashier = self.get_object()  # only this business's own cashiers
        with transaction.atomic():
            cashier.user.is_active = active
            cashier.user.save(update_fields=["is_active"])
            if not active:
                Token.objects.filter(user=cashier.user).delete()  # log them out now
        return Response(CashierProfileSerializer(cashier).data)

    @action(detail=True, methods=["post"])
    def deactivate(self, request, pk=None):
        return self._set_active(False)

    @action(detail=True, methods=["post"])
    def reactivate(self, request, pk=None):
        return self._set_active(True)


class CreatorDetailView(RetrieveAPIView):
    """A creator's public profile, for businesses reviewing applicants."""

    permission_classes = [IsBusinessOrCreator]
    queryset = CreatorProfile.objects.all()
    serializer_class = CreatorPublicSerializer


class BusinessDetailView(RetrieveAPIView):
    """A business's profile, for creators looking at a campaign."""

    permission_classes = [IsBusinessOrCreator]
    queryset = BusinessProfile.objects.all()
    serializer_class = BusinessProfileSerializer