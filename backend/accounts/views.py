from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from .serializers import ProfileSerializer
from .serializers import UserSearchSerializer

from .serializers import LoginSerializer, RegisterSerializer

from .serializers import LoginSerializer


class LoginView(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request):

        print("=" * 60)
        print("REQUEST DATA:", request.data)

        serializer = LoginSerializer(data=request.data)

        if not serializer.is_valid():
            print("SERIALIZER ERRORS:", serializer.errors)

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        username = serializer.validated_data.get("username")
        password = serializer.validated_data.get("password")

        print("USERNAME:", repr(username))
        print("PASSWORD:", repr(password))

        user = authenticate(
            username=username,
            password=password
        )

        print("AUTHENTICATED USER:", user)

        if user is None:
            return Response(
                {
                    "success": False,
                    "message": "Invalid username or password"
                },
                status=status.HTTP_401_UNAUTHORIZED
            )

        # if not user.is_superuser:
        #     return Response(
        #         {
        #             "success": False,
        #             "message": "Only superusers can login."
        #         },
        #         status=status.HTTP_403_FORBIDDEN
        #     )

        refresh = RefreshToken.for_user(user)

        response = {
            "success": True,
            "message": "Login Successful",
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "is_superuser": user.is_superuser,
                "is_staff": user.is_staff,
            },
        }

        print("LOGIN SUCCESS")
        print("=" * 60)

        return Response(response, status=status.HTTP_200_OK)
    
class RegisterView(APIView):
    authentication_classes = []
    Permission_classes = []

    def post(self, request):
        print("=" * 60)
        print("REGISTER REQUEST:",request.data)

        serializer = RegisterSerializer(data=request.data)

        if not serializer.is_valid():
            print("REGISTER ERRORS:", serializer.errors)

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST 
            )
        user = serializer.save()

        print("REGISTER SUCCESS:", user.username)
        print("=" * 60)

        return Response(
            {
                "success":True,
                "message":"Registration Successful",
                "user":{
                    "id": user.id,
                    "username": user.username,
                    "email": user.email,
                },
            },
            status=status.HTTP_201_CREATED,
        )

class ProfileView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated]

    parser_classes = [MultiPartParser,FormParser]

    def get(self, request):
        profile = request.user.profile
        serializer = ProfileSerializer(profile)
        return Response(
            serializer.data
        )

    def patch (self, request):
        profile = request.user.profile

        serializer = ProfileSerializer(
            profile,
            data= request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status = status.HTTP_400_BAD_REQUEST
        )

class UserSearchView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        query = request.GET.get("q","")

        users = User.objects.filter(
            username__icontains  = query
        ).exclude(id=request.user.id)[:15]

        serializer = UserSearchSerializer(
            users,
            many=True,
            context = {"request":request}
        )
        return Response(serializer.data)