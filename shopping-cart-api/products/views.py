from django.db.models.deletion import ProtectedError
from rest_framework.viewsets import ModelViewSet
from rest_framework.response import Response
from rest_framework import status

from .models import Product
from .serializers import ProductSerializer

class ProductViewSet(ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

    def destroy(self, request, *args, **kwargs):
      try:
        return super().destroy(request, *args, **kwargs)
      except ProtectedError:
        return Response(
          {
            "detail": "You cannot delete this product because it has associated orders"
          },
          status=status.HTTP_400_BAD_REQUEST
        )