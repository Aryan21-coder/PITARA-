from django.db import models
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.parsers import JSONParser, MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.authtoken.models import Token

from .models import Gift, Profile

from .models import Memory
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.utils.dateparse import parse_date


@api_view(["GET"])
@permission_classes([AllowAny])
def health_check(request):
    return Response({
        "success": True,
        "application": "Pitara",
        "message": "Pitara backend is running!"
    })


# -----------------------------
# USER REGISTRATION
# -----------------------------

@api_view(["POST"])
@permission_classes([AllowAny])
@parser_classes([JSONParser, MultiPartParser, FormParser])
def register_user(request):
    full_name = request.data.get("full_name", "").strip()
    email = request.data.get("email", "").strip().lower()
    mobile_number = request.data.get("mobile_number", "").strip()
    password = request.data.get("password", "")
    confirm_password = request.data.get("confirm_password", "")
    profile_photo = request.FILES.get("profile_photo")

    if not all([full_name, email, mobile_number, password]):
        return Response(
            {"message": "Please fill in all required fields."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if len(mobile_number) != 10 or not mobile_number.isdigit():
        return Response(
            {"message": "Enter a valid 10-digit mobile number."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if password != confirm_password:
        return Response(
            {"message": "Passwords do not match."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(email__iexact=email).exists():
        return Response(
            {"message": "An account with this email already exists."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if Profile.objects.filter(mobile_number=mobile_number).exists():
        return Response(
            {"message": "This mobile number is already registered."},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        validate_password(password)
    except ValidationError as error:
        return Response(
            {"message": list(error.messages)},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        with transaction.atomic():
            user = User.objects.create_user(
                username=email,
                email=email,
                first_name=full_name,
                password=password
            )

            Profile.objects.create(
                user=user,
                mobile_number=mobile_number,
                profile_photo=profile_photo
            )

            token = Token.objects.create(user=user)

        return Response({
            "success": True,
            "message": "Your Pitara account has been created!",
            "token": token.key,
            "user": {
                "id": user.id,
                "full_name": user.first_name,
                "email": user.email,
                "mobile_number": user.profile.mobile_number,
            }
        }, status=status.HTTP_201_CREATED)

    except Exception:
        return Response(
            {"message": "Unable to create your account. Please try again."},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# -----------------------------
# USER LOGIN
# -----------------------------

@api_view(["POST"])
@permission_classes([AllowAny])
def login_user(request):
    email = request.data.get("email", "").strip().lower()
    password = request.data.get("password", "")

    if not email or not password:
        return Response(
            {"message": "Email and password are required."},
            status=status.HTTP_400_BAD_REQUEST
        )

    user = authenticate(
        request,
        username=email,
        password=password
    )

    if user is None:
        return Response(
            {"message": "Invalid email or password."},
            status=status.HTTP_401_UNAUTHORIZED
        )

    token, created = Token.objects.get_or_create(user=user)

    profile = getattr(user, "profile", None)

    return Response({
        "success": True,
        "message": "Login successful!",
        "token": token.key,
        "user": {
            "id": user.id,
            "full_name": user.first_name,
            "email": user.email,
            "mobile_number": profile.mobile_number if profile else "",
        }
    })


# -----------------------------
# CURRENT USER PROFILE
# -----------------------------

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def current_user(request):
    user = request.user
    profile = getattr(user, "profile", None)

    return Response({
        "success": True,
        "user": {
            "id": user.id,
            "full_name": user.first_name,
            "email": user.email,
            "mobile_number": profile.mobile_number if profile else "",
            "profile_photo": (
                request.build_absolute_uri(profile.profile_photo.url)
                if profile and profile.profile_photo
                else None
            ),
        }
    })


# -----------------------------
# USER LOGOUT
# -----------------------------

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def logout_user(request):
    request.user.auth_token.delete()

    return Response({
        "success": True,
        "message": "You have been logged out."
    })


# -----------------------------
# EXISTING GIFT APIs
# -----------------------------

@api_view(["POST"])
@permission_classes([AllowAny])
def create_gift(request):
    gift_data = request.data.get("gift_data")

    if not isinstance(gift_data, dict):
        return Response(
            {
                "success": False,
                "message": "Valid gift data is required."
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    gift = Gift.objects.create(gift_data=gift_data)

    return Response(
        {
            "success": True,
            "gift_id": str(gift.id),
            "message": "Gift saved successfully!"
        },
        status=status.HTTP_201_CREATED
    )


@api_view(["GET"])
@permission_classes([AllowAny])
def get_gift(request, gift_id):
    gift = get_object_or_404(Gift, id=gift_id)

    return Response({
        "success": True,
        "gift_id": str(gift.id),
        "gift_data": gift.gift_data
    })

# --------------------------------
# MEMORIES BUCKET APIs
# --------------------------------

@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
@parser_classes([MultiPartParser, FormParser, JSONParser])
def memories_list_create(request):

    # GET: Return only this user's memories
    if request.method == "GET":
        memories = Memory.objects.filter(user=request.user)

        category = request.query_params.get("category")
        search = request.query_params.get("search")
        sort = request.query_params.get("sort", "newest")
        favorites = request.query_params.get("favorites")

        if category and category != "all":
            memories = memories.filter(category=category)

        if search:
            memories = memories.filter(
                models.Q(title__icontains=search) |
                models.Q(description__icontains=search)
            )

        if favorites == "true":
            memories = memories.filter(is_favorite=True)

        if sort == "oldest":
            memories = memories.order_by("created_at")
        elif sort == "favorites":
            memories = memories.order_by("-is_favorite", "-created_at")
        else:
            memories = memories.order_by("-created_at")

        data = []

        for memory in memories:
            data.append({
                "id": str(memory.id),
                "title": memory.title,
                "description": memory.description,
                "category": memory.category,
                "photo": (
                    request.build_absolute_uri(memory.photo.url)
                    if memory.photo else None
                ),
                "memory_date": memory.memory_date,
                "is_favorite": memory.is_favorite,
                "is_shared": memory.is_shared,
                "share_token": str(memory.share_token),
                "created_at": memory.created_at,
            })

        return Response({
            "success": True,
            "memories": data,
            "count": len(data),
        })

    # POST: Create a memory
    title = request.data.get("title", "").strip()
    description = request.data.get("description", "")
    category = request.data.get("category", "special")
    photo = request.FILES.get("photo")
    date_value = request.data.get("memory_date")

    allowed_categories = [
        value for value, label in Memory.CATEGORIES
    ]

    if not title:
        return Response(
            {"message": "Memory title is required."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if category not in allowed_categories:
        return Response(
            {"message": "Invalid memory category."},
            status=status.HTTP_400_BAD_REQUEST
        )

    memory_date = None

    if date_value:
        memory_date = parse_date(date_value)

        if not memory_date:
            return Response(
                {"message": "Invalid memory date."},
                status=status.HTTP_400_BAD_REQUEST
            )

    memory = Memory.objects.create(
        user=request.user,
        title=title,
        description=description,
        category=category,
        photo=photo,
        memory_date=memory_date,
    )

    return Response({
        "success": True,
        "message": "Memory saved successfully!",
        "memory_id": str(memory.id),
    }, status=status.HTTP_201_CREATED)


@api_view(["GET", "PATCH", "DELETE"])
@permission_classes([IsAuthenticated])
@parser_classes([MultiPartParser, FormParser, JSONParser])
def memory_detail(request, memory_id):

    memory = get_object_or_404(
        Memory,
        id=memory_id,
        user=request.user
    )

    if request.method == "GET":
        return Response({
            "success": True,
            "memory": {
                "id": str(memory.id),
                "title": memory.title,
                "description": memory.description,
                "category": memory.category,
                "photo": (
                    request.build_absolute_uri(memory.photo.url)
                    if memory.photo else None
                ),
                "memory_date": memory.memory_date,
                "is_favorite": memory.is_favorite,
                "is_shared": memory.is_shared,
                "share_token": str(memory.share_token),
            }
        })

    if request.method == "DELETE":
        memory.delete()

        return Response({
            "success": True,
            "message": "Memory deleted."
        })

    if "title" in request.data:
        memory.title = request.data.get("title", "").strip()

    if "description" in request.data:
        memory.description = request.data.get("description", "")

    if "category" in request.data:
        allowed = [value for value, label in Memory.CATEGORIES]

        if request.data["category"] not in allowed:
            return Response(
                {"message": "Invalid category."},
                status=status.HTTP_400_BAD_REQUEST
            )

        memory.category = request.data["category"]

    if "memory_date" in request.data:
        date_value = request.data.get("memory_date")
        memory.memory_date = parse_date(date_value) if date_value else None

    if "photo" in request.FILES:
        memory.photo = request.FILES["photo"]

    if "is_favorite" in request.data:
        memory.is_favorite = (
            str(request.data["is_favorite"]).lower() == "true"
        )

    memory.save()

    return Response({
        "success": True,
        "message": "Memory updated successfully."
    })


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def toggle_memory_share(request, memory_id):

    memory = get_object_or_404(
        Memory,
        id=memory_id,
        user=request.user
    )

    memory.is_shared = not memory.is_shared
    memory.save(update_fields=["is_shared"])

    return Response({
        "success": True,
        "is_shared": memory.is_shared,
        "share_url": (
            f"{request.scheme}://{request.get_host()}/api/memories/shared/"
            f"{memory.share_token}/"
            if memory.is_shared else None
        )
    })


@api_view(["GET"])
@permission_classes([AllowAny])
def get_shared_memory(request, share_token):

    memory = get_object_or_404(
        Memory,
        share_token=share_token,
        is_shared=True
    )

    return Response({
        "success": True,
        "memory": {
            "title": memory.title,
            "description": memory.description,
            "category": memory.category,
            "photo": (
                request.build_absolute_uri(memory.photo.url)
                if memory.photo else None
            ),
            "memory_date": memory.memory_date,
        }
    })
