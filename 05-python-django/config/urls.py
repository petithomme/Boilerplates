from django.contrib import admin
from django.urls import path
from core import views

urlpatterns = [
    path("", views.hello),
    path("health", views.health),
    path("admin/", admin.site.urls),
]
