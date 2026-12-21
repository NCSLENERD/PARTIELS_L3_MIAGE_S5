from rest_framework.generics import ListAPIView, RetrieveAPIView

from pizzas.serializers import PizzaSerializer, IngredientSerializer
from .models import Pizza, Ingredient


class PizzaDetailByNameApi(RetrieveAPIView):
    queryset = Pizza.objects.all()
    serializer_class = PizzaSerializer
    lookup_field = "name"
    

class PizzaListApi(ListAPIView):
    queryset = Pizza.objects.all()
    serializer_class = PizzaSerializer

class IngredientListApi(ListAPIView):
    queryset = Ingredient.objects.all()
    serializer_class = IngredientSerializer
    