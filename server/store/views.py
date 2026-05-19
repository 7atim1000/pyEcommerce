# After update this file must make migration:- py manage.py makemigrations, py manage.py migrate
# from django.http import JsonResponse
# # Create your views here.
# def home(request):
#     data = {
#         'message' : 'Welcome to the Ecommerce Store'
#     }
#     return JsonResponse(data)

from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer

@api_view(['GET'])
def get_products(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def get_product(request, pk):
    # (request, pk) ARE parameters
    try:
        product = Product.objects.get(id=pk)
        serializer = ProductSerializer(product, context = {'request':request})
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found!'}, status=404)
    
@api_view(['GET'])
def get_categories(request):
    categories = Category.objects.all()
    serializers = CategorySerializer(categories, many=True)
    return Response(serializers.data)




