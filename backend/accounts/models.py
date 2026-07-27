from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    GENDER_CHOICES = (
        ("Male", "Male"),
        ("Female","Female"),
        ("Other","Other"),
    )

    user = models.OneToOneField(
        User,on_delete=models.CASCADE,related_name="profile",
    )

    mobile = models.CharField(max_length=15)

    gender = models.CharField(
        max_length=10,
        choices=GENDER_CHOICES
    )

    bio = models.TextField(
        blank=True,
        default="Hey there! I'm using this socail media app."
    )

    profile_image = models.ImageField(
        upload_to="profile_images/",
        blank=True,
        null=True,
    )

    def __str__(self):
        return self.user.username

class Follow(models.Model):
    follower = models.ForeignKey(
        User,
        related_name="following",
        on_delete=models.CASCADE,
    )

    following = models.ForeignKey(
        User,
        related_name="follower",
        on_delete=models.CASCADE,

    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("follower","following")

    def __str__(self):
        return f"{self.follower.username} follows {self.following.username}"