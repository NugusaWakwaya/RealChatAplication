from django.urls import path
from channels.routing import ProtocolTypeRouter, URLRouter
from . import consumers  # Create this file next

websocket_urlpatterns = [
    path('ws/api/<str:room_name>/', consumers.ChatConsumer.as_asgi()),
]