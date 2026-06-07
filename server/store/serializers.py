from rest_framework import serializers
from .models import Product, Category, Cart, CartItem
from django.contrib.auth.models import User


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

class CartItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source='product.name', read_only=True)
    product_price = serializers.DecimalField(source='product.price', max_digits=10, decimal_places=2, read_only=True)
    product_image = serializers.ImageField(source='product.image', read_only=True)

    class Meta: 
        model = CartItem
        # fields = ['id', 'product', 'product_name', 'product_price', 'product_image', 'quantity'] 
        fields = '__all__'

class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    # total = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    total = serializers.ReadOnlyField()

    class Meta: 
        model = Cart
        fields = '__all__'


# Serializers FOR Users & Authentication 
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

# Serializer FOR Registraion & Signup
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password2']

    #  Validates registeration
    def validate(self, data):
        if data ['password'] != data['password2']:
            raise serializers.ValidationError("Passwords do not match!")
        return data
    
    # Registration
    def create (self, validate_data):
        username = validate_data['username']
        email = validate_data.get('email', '')
        password = validate_data['password']
        
        user = User.objects.create_user(username=username, email=email, password=password)
        return user


