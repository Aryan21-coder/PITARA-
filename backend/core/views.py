
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404

from .models import Gift


@api_view(["GET"])
def health_check(request):
    return Response({
        "success": True,
        "application": "Pitara",
        "message": "Pitara backend is running!"
    })


# Save a new gift
@api_view(["POST"])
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


# Retrieve a gift using its unique ID
@api_view(["GET"])
def get_gift(request, gift_id):
    gift = get_object_or_404(Gift, id=gift_id)

    return Response({
        "success": True,
        "gift_id": str(gift.id),
        "gift_data": gift.gift_data
    })
