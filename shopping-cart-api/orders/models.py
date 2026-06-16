from django.db import models

from products.models import Product


class Order(models.Model):
  STATUS_PENDING = "pending"
  STATUS_PAID = "paid"
  STATUS_CANCELLED = "cancelled"

  STATUS_CHOICES = [
    (STATUS_PENDING, "Pending"),
    (STATUS_PAID, "Paid"),
    (STATUS_CANCELLED, "Cancelled"),
  ]

  customer_name = models.CharField(max_length=255)
  customer_email = models.EmailField()

  total = models.DecimalField(
    max_digits=10,
    decimal_places=2,
    default=0
  )

  status = models.CharField(
    max_length=20,
    choices=STATUS_CHOICES,
    default=STATUS_PENDING,
  )

  created_at = models.DateTimeField(auto_now_add=True)

  def __str__(self):
    return f"Order #{self.pk}"


class OrderItem(models.Model):
  order = models.ForeignKey(
    Order,
    related_name="items",
    on_delete=models.CASCADE,
  )

  product = models.ForeignKey(
    Product,
    on_delete=models.PROTECT,
  )

  quantity = models.PositiveIntegerField()

  unit_price = models.DecimalField(
    max_digits=10,
    decimal_places=2,
  )

  subtotal = models.DecimalField(
    max_digits=10,
    decimal_places=2,
  )

  def __str__(self):
    return self.product.title