from django.db import transaction
from django.db.models import F

from rest_framework.views import APIView
from rest_framework.viewsets import ModelViewSet
from rest_framework.response import Response
from rest_framework import status

from products.models import Product
from .models import Order, OrderItem
from .serializers import (
  OrderSerializer,
  OrderCreateSerializer,
  OrderItemSerializer,
)


class OrderViewSet(ModelViewSet):
  queryset = Order.objects.all()

  def get_serializer_class(self):
    if self.action == "create":
      return OrderCreateSerializer
    return OrderSerializer


class OrderItemViewSet(ModelViewSet):
  queryset = OrderItem.objects.all()
  serializer_class = OrderItemSerializer


class CheckoutView(APIView):

    @transaction.atomic
    def post(self, request):

        data = request.data

        customer_name = data.get("customer_name")
        customer_email = data.get("customer_email")
        items = data.get("items", [])

        if not items:
            return Response(
                {"detail": "Carrito vacío"},
                status=status.HTTP_400_BAD_REQUEST
            )

        order = Order.objects.create(
            customer_name=customer_name,
            customer_email=customer_email,
            total=0,
        )

        total = 0

        for item in items:
            product_id = item["product_id"]
            quantity = item["quantity"]

            # 🔥 stock check + update atómico
            updated = Product.objects.filter(
                id=product_id,
                stock__gte=quantity
            ).update(
                stock=F("stock") - quantity
            )

            if updated == 0:
                transaction.set_rollback(True)
                return Response(
                    {
                        "detail": f"Stock insuficiente para product {product_id}"
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            product = Product.objects.get(id=product_id)

            subtotal = product.price * quantity

            OrderItem.objects.create(
                order=order,
                product=product,
                quantity=quantity,
                unit_price=product.price,
                subtotal=subtotal,
            )

            total += subtotal

        order.total = total
        order.save()

        return Response(
            {
                "order_id": order.id,
                "total": order.total,
                "status": order.status,
            },
            status=status.HTTP_201_CREATED
        )