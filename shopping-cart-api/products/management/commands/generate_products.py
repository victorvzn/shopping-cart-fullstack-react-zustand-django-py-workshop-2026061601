from faker import Faker
from django.core.management.base import BaseCommand

from products.models import Product

fake = Faker()


class Command(BaseCommand):
  def handle(self, *args, **kwargs):

    Product.objects.all().delete()

    for i in range(1, 51):
      Product.objects.create(
        title=fake.catch_phrase(),
        description=fake.text(150),
        price=round(fake.pyfloat(
          min_value=10,
          max_value=2500,
          right_digits=2
        ), 2),
        stock=fake.random_int(5, 100),
        thumbnail=f"https://picsum.photos/seed/{i}/400/300"
      )

    self.stdout.write(
      self.style.SUCCESS("50 products created")
    )