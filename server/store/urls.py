from django.urls import path
# from .views import home
from . import views
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView 

# Creating routes and pathes

urlpatterns = [
    # path('', home),
    # Products routes
    path('products/', views.get_products),
    path('products/<int:pk>/', views.get_product),

    # Categories routes
    path('categories/', views.get_categories),

    # Carts routes
    path('cart/', views.get_cart),
    path('cart/add/', views.add_to_cart),
    path('cart/remove/', views.remove_from_cart),
    path('cart/update/', views.update_cart_quantity),

    # Orders & Checkout routes
    path('orders/create/', views.create_order),
    
    # Authentication routes
    # For registration
    path('register/', views.register_view),
    # For login
    
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    
    # For token expire refresh
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),


]