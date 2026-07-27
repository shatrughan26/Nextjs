from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Profile
from rest_framework import serializers
from .models import Profile, Follow
class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

class RegisterSerializer(serializers.ModelSerializer):
    name = serializers.CharField(write_only = True)
    mobile = serializers.CharField(write_only = True)
    gender = serializers.CharField(write_only = True)
    confirm_password = serializers.CharField(write_only = True)

    class Meta:
        model = User
        fields = [
            "name",
            "username",
            "email",
            "mobile",
            "gender",
            "password",
            "confirm_password",
        ]

        extra_kwargs = {
            "password": {"write_only":True}
        }

    def validate_email(self,value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already exists")
        return value
    
    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Username is already exists")
        return value
    
    def validate_mobile(self, value):
        if len(value) != 10 or not value.isdigit():
            raise serializers.ValidationError("Enter a valid 10 digits mobile number")
        return value
    
    def validate(self, attrs):
        if attrs["password"] != attrs["confirm_password"]:
            raise serializers.ValidationError({"confirm password" : "password do not match."})
        return attrs

    def create(self, validated_data):
        validated_data.pop("confirm_password")

        mobile = validated_data.pop("mobile")
        gender = validated_data.pop("gender")
        full_name = validated_data.pop("name")

        names = full_name.split(maxsplit=1)
        first_name = names[0]
        last_name = names[1] if len(names) > 1 else ""

        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            first_name=first_name,
            last_name=last_name,
        )

        Profile.objects.create(
            user=user,
            mobile=mobile,
            gender=gender,
        )

        return user

from .models import Profile, Follow

class ProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(
        source="user.username",
        read_only=True,
    )

    name = serializers.SerializerMethodField()
    followers_count = serializers.SerializerMethodField()
    following_count = serializers.SerializerMethodField()

    class Meta:
        model = Profile
        fields = [
            "username",
            "name",
            "bio",
            "mobile",
            "gender",
            "profile_image",
            "followers_count",
            "following_count",
        ]

    def get_name(self, obj):
        return f"{obj.user.first_name} {obj.user.last_name}".strip()

    def get_followers_count(self, obj):
        return Follow.objects.filter(
            following=obj.user
        ).count()

    def get_following_count(self, obj):
        return Follow.objects.filter(
            follower=obj.user
        ).count()

class UserSearchSerializer(serializers.ModelSerializer):
    profile_image = serializers.ImageField(
        source = "profile.profile_image",
        read_only = True
    )

    name = serializers.SerializerMethodField()
    is_following = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "name",
            "profile_image",
            "is_following",
        ]

    def get_name(self, obj):
        return f"{obj.first_name} {obj.last_name}".strip()

    def get_is_following(self, obj):
        request = self.context.get("request")

        if not request or request.user.is_anonymous:
            return False

        return Follow.objects.filter(
            follower = request.user,
            following = obj,
        ).exists()

class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(
        source = "user.username",
        read_only=True
    )

    name = serializers.SerializerMethodField()
    is_following = serializers.SerializerMethodField()

    followers_count = serializers.SerializerMethodField()
    following_count = serializers.SerializerMethodField()
    class Meta:
        model = Profile
        fields = [
            "username",
            "name",
            "bio",
            "gender",
            "profile_image",
            "is_following",
            "followers_count",
            "following_count",
        ]

    def get_name(self, obj):
        return f"{obj.user.first_name} {obj.user.last_name}".strip()

    def get_is_following(self, obj):
        request = self.context.get("request")

        if not request or request.user.is_anonymous:
            return False

        return Follow.objects.filter(
            follower = request.user,
            following = obj.user,
        ).exists()

    def get_followers_count(self, obj):
        return Follow.objects.filter(
            following=obj.user
        ).count()

    def get_following_count(self, obj):
        return Follow.objects.filter(
            follower = obj.user
        ).count()