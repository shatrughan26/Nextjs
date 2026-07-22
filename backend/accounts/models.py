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