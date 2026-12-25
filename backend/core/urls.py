from django.urls import path
from . import views

urlpatterns = [
    path("register/", views.register_user, name="register_user"),
    path("login/", views.login_user, name="login_user"),
    path("me/", views.current_user, name="current_user"),
    path("logout/", views.logout_user, name="logout_user"),

    path("memories/", views.memory_list_create, name="memory_list_create"),
    path("memories/<int:memory_id>/", views.memory_detail, name="memory_detail"),
    path("memories/<int:memory_id>/share/", views.toggle_memory_share, name="toggle_memory_share"),
    path("shared-memories/<uuid:share_token>/", views.get_shared_memory, name="get_shared_memory"),
]