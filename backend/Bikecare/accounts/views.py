from rest_framework import generics
from rest_framework.permissions import AllowAny
from .serializers import RegisterSerializer
from django.contrib.auth import login
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import LoginSerializer
from django.contrib.auth import logout
from rest_framework.permissions import IsAuthenticated
from .permissions import IsCustomer, IsMechanic, IsAdministrator


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.validated_data["user"]

        login(request, user)

        return Response(
            {
                "message": "Login successful",
                "user_id": user.user_id,
                "first_name": user.first_name,
                "role": user.role,
            },
            status=status.HTTP_200_OK,
        )


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        logout(request)

        return Response({"message": "Logout successful"}, status=status.HTTP_200_OK)


class CurrentUserView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        return Response(
            {
                "user_id": user.user_id,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "email": user.email,
                "phone_no": user.phone_no,
                "role": user.role,
                "status": user.status,
            }
        )


class CustomerTestView(APIView):
    permission_classes = [IsCustomer]

    def get(self, request):
        return Response(
            {"message": "Welcome to the customer area!", "role": request.user.role}
        )


class MechanicTestView(APIView):
    permission_classes = [IsMechanic]

    def get(self, request):
        return Response(
            {"message": "Welcome to the mechanic area!", "role": request.user.role}
        )


class AdministratorTestView(APIView):
    permission_classes = [IsAdministrator]

    def get(self, request):
        return Response(
            {"message": "Welcome to the administrator area!", "role": request.user.role}
        )
