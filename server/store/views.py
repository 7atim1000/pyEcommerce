
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes

#Authtication
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth.models import User
from rest_framework import status

from .models import Category, Product, Cart, CartItem, Order, OrderItem
from .serializers import CategorySerializer, ProductSerializer, CartSerializer, CartItemSerializer, RegisterSerializer, UserSerializer

#Fetch All Products
@api_view(['GET'])
@permission_classes([AllowAny])
def get_products(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

#Fetch products BY Id
@api_view(['GET'])
def get_product(request, pk):
    # (request, pk) ARE parameters
    try:
        product = Product.objects.get(id=pk)
        serializer = ProductSerializer(product, context = {'request':request})
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found!'}, status=404)

#Categories View
@api_view(['GET'])
def get_categories(request):
    categories = Category.objects.all()
    serializers = CategorySerializer(categories, many=True)
    return Response(serializers.data)


#Cart View
@api_view(['GET'])
# Authentication permission
# @permission_classes([AllowAny])
@permission_classes([IsAuthenticated])

def get_cart(request):
    cart, created = Cart.objects.get_or_create(user=request.user)
    serializer = CartSerializer(cart)
    return Response(serializer.data)


#New cart errorHandling
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    try:
        product_id = request.data.get('product_id')
        product = Product.objects.get(id=product_id)
        cart, created = Cart.objects.get_or_create(user=request.user)
        item, created = CartItem.objects.get_or_create(cart=cart, product=product)
        if not created:
            item.quantity += 1
            item.save()
        return Response({'message': 'Product added to cart successfully', "cart": CartSerializer(cart).data})
    except Product.DoesNotExist:
        return Response({'detail': 'Product not found'}, status=404)
    except Exception as e:
        return Response({'detail': str(e)}, status=400)


#Update the cart
@api_view(['POST'])
@permission_classes([IsAuthenticated])

def update_cart_quantity(request):
    #get item and quantity
    item_id = request.data.get('item_id')
    quantity = request.data.get('quantity')

    #this the logic
    if not item_id or quantity is None:
        return Response({'error' : 'Item ID and Quantity are Required'}, status=400)
   
    try:
        item = CartItem.objects.get(id=item_id)
        if int(quantity) < 1 :
            item.delete()
            return Response({'error' : 'Quantity must be at least 1'}, status=400)
        
        item.quantity = quantity 
        item.save()
        serializer = CartItemSerializer(item)
        return Response(serializer.data)
    except CartItem.DoesNotExist:
        return Response({'error' : 'Cart item not found' }, status=404)

#Remove the cart
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def remove_from_cart(request):
    item_id = request.data.get('item_id')
    CartItem.objects.filter(id=item_id).delete()
    return Response({'mesage': 'Item removed from cart suucessfully'})


#Orders View
@api_view(['POST'])
#Authenticated permissions
@permission_classes([IsAuthenticated])

def create_order(request):
    try:
        data = request.data
        name = data.get('name')
        address = data.get('address')
        phone = data.get('phone')
        payment_method = data.get('payment_method', 'COD')

        #Validate the phone number 
        if not phone.isdigit() or len(phone) < 10:
            return Response({'error' : 'Invalid phone number!'}, status=400)
        
        #Get user cart
        cart, created = Cart.objects.get_or_create(user = request.user)
        if not cart.items.exists():
            return Response({'error' : 'Cart is empty'}, status = 400 )
        
        total = sum([item.product.price * item.quantity for item in cart.items.all()])

        order = Order.objects.create(user = request.user, total_amount=total)
        for item in cart.items.all():
            OrderItem.objects.create(
                order= order,
                product= item.product,
                quantity= item.quantity,
                price= item.product.price
            )
        
        #Clear the cart
        cart.items.all().delete()
        return Response({'message' : 'Order created successfully', 'order_id' : order.id})
    
    except Exception as e:
        return Response({'error':str(e)}, status=500)



    # try:
    #     data = request.data

    #     name = data.get('name')
    #     address = data.get('address')
    #     phone = data.get('phone')
    #     payment_method = data.get('payment_method', 'COD')

    #     cart = Cart.objects.first()
    #     if not cart or not cart.items.exists():
    #         return Response({'error': 'Cart is empty'}, status=400)
        
    #     total = sum(float(item.product.price) * item.quantity for item in cart.items.all())

    #     # Create order
    #     order = Order.objects.create(
    #         user = None ,
    #         total_amount = total ,
    #     )

    #     # Create order item 
    #     for item in cart.items.all():
    #         OrderItem.objects.create(
    #             order = order,
    #             product = item.product,
    #             quantity = item.quantity, 
    #             price = item.product.price

    #         )
        
    #     # Clear cart 
    #     cart.items.all().delete()

    #     return Response({
    #         "message": "Order Placed Successfully",
    #         "order_id" : order.id,
    #     })
    
    # except Exception as e :
    #     return Response({"error": str(e)}, status=500)


    
#Authentication Views
#1- registration :- add permission_classes  in import line FROM rest_framework.decorators
@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
       
        return Response({"message":"User created successfully", "user": UserSerializer(user).data}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



    






