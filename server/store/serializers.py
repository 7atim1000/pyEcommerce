from rest_framework import serializers
from .models import Product, Category

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'
        #__all__ is a private attrebute marked by double _ and this is not be directly accessed OR modefied from outside a class and ANY SUCH attempt wiill result an attribute error

class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)

    class Meta:
        model = Product
        fields = '__all__'        