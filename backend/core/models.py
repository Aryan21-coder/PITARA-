import uuid

from django.db import models
from django.contrib.auth.models import User


class Gift(models.Model):
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )
    gift_data = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Gift {self.id}"


class Profile(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="profile"
    )
    mobile_number = models.CharField(max_length=10, unique=True)
    profile_photo = models.ImageField(
        upload_to="profile_photos/",
        blank=True,
        null=True
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.user.email


class Memory(models.Model):
    CATEGORY_CHOICES = [
        ("special", "Our Special Moments"),
        ("letters", "Love Letters"),
        ("photos", "Photos & Memories"),
        ("gifts", "Received Gifts"),
        ("voice", "Voice Notes"),
        ("anniversaries", "Anniversaries"),
        ("surprises", "Special Surprises"),
    ]

    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="memories"
    )
    title = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES,
        default="special"
    )
    photo = models.ImageField(
        upload_to="memories/",
        blank=True,
        null=True
    )
    memory_date = models.DateField(blank=True, null=True)
    is_favorite = models.BooleanField(default=False)
    is_shared = models.BooleanField(default=False)
    share_token = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title