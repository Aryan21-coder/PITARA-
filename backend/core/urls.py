
from django.urls import path
from .views import health_check, create_gift, get_gift

urlpatterns = [
    path("health/", health_check, name="health_check"),

    # Gift APIs
    path("gifts/", create_gift, name="create_gift"),
    path("gifts/<uuid:gift_id>/", get_gift, name="get_gift"),
]
