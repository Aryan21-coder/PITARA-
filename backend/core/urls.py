
from django.urls import path
from . import views

urlpatterns = [
    # Health check
    path("health/", views.health_check, name="health_check"),

    # Authentication
    path("register/", views.register_user, name="register_user"),
    path("login/", views.login_user, name="login_user"),
    path("me/", views.current_user, name="current_user"),
    path("logout/", views.logout_user, name="logout_user"),

    # Gifts
    path("gifts/", views.create_gift, name="create_gift"),
    path("gifts/<uuid:gift_id>/", views.get_gift, name="get_gift"),

    # Memories
    path("memories/", views.memories_list_create, name="memories_list_create"),
    path(
        "memories/<uuid:memory_id>/",
        views.memory_detail,
        name="memory_detail"
    ),
    path(
        "memories/<uuid:memory_id>/share/",
        views.toggle_memory_share,
        name="toggle_memory_share"
    ),
    path(
        "shared-memories/<uuid:share_token>/",
        views.get_shared_memory,
        name="get_shared_memory"
    ),
]
