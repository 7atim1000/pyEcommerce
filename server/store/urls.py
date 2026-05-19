from django.urls import path
# from .views import home
from . import views

urlpatterns = [
    # path('', home),
    path('products/', views.get_products),
    path('products/<int:pk>/', views.get_product),
    path('categories/', views.get_categories),
]