from rest_framework import serializers

from products.models import Product
from .models import Order, OrderItem

class OrderItemSerializer(serializers.ModelSerializer):
  product_title = serializers.CharField(source="product.title", read_only=True)

  class Meta:
    model = OrderItem
    fields = [
      "id",
      "product",
      "product_title",
      "quantity",
      "unit_price",
      "subtotal",
    ]


class OrderItemCreateSerializer(serializers.Serializer):
  product_id = serializers.IntegerField()
  quantity = serializers.IntegerField(min_value=1)


class OrderSerializer(serializers.ModelSerializer):
  items = OrderItemSerializer(many=True, read_only=True)

  class Meta:
    model = Order
    fields = [
      "id",
      "customer_name",
      "customer_email",
      "total",
      "status",
      "created_at",
      "items",
    ]


class OrderCreateSerializer(serializers.ModelSerializer):
  items = OrderItemCreateSerializer(many=True)

  class Meta:
    model = Order
    fields = [
      "customer_name",
      "customer_email",
      "items",
    ]

  def create(self, validated_data):
    items_data = validated_data.pop("items")

    order = Order.objects.create(**validated_data)

    total = 0

    for item in items_data:
      product = Product.objects.select_for_update().get(
        id=item["product_id"]
      )

      quantity = item["quantity"]

      if product.stock < quantity:
        raise serializers.ValidationError(
          f"Stock insuficiente para {product.title}"
        )

      subtotal = product.price * quantity

      OrderItem.objects.create(
        order=order,
        product=product,
        quantity=quantity,
        unit_price=product.price,
        subtotal=subtotal,
      )

      product.stock -= quantity
      product.save()

      total += subtotal

    order.total = total
    order.save()

    return order