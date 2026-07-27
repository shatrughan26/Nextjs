from django.urls import path
from .views import (
    LoginView,
    RegisterView,
    ProfileView,
    UserSearchView,
    UserProfileView,
    FollowUserView,
)

urlpatterns = [
    path("login/", LoginView.as_view(), name="login"),
    path("register/", RegisterView.as_view(), name="register"),
    path("profile/", ProfileView.as_view(), name="profile"),
    path("explore/", UserSearchView.as_view(), name="explore"),

    # View another user's profile
    path(
        "users/<str:username>/",
        UserProfileView.as_view(),
        name="user-profile",
    ),

    path(
        "users/<str:username>/follow/",
        FollowUserView.as_view(),
        name="follow-user"
    ),
]