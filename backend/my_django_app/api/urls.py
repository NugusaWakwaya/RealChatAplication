from django.urls import path, include

urlpatterns = [
    path('api/messages/', include('api.urls')),  # Add this line for API endpoints
    path('ws/', include('api.routing')),  # Include WebSocket routing
]