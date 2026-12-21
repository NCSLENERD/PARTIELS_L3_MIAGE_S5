from rest_framework.generics import ListAPIView, RetrieveAPIView

from .models import Pizza, Ingredient
from .serializers import PizzaSerializer, IngredientSerializer


class PizzaDetailByNameApi(RetrieveAPIView):
    queryset = Pizza.objects.all()
    serializer_class = PizzaSerializer
    lookup_field = "name"


class PizzaListApi(ListAPIView):
    serializer_class = PizzaSerializer

    def get_queryset(self):
        pizzas = Pizza.objects.all()

        ingredient = self.request.query_params.get("ingredient")

        if ingredient:
            pizzas = pizzas.filter(
                ingredients__name__iexact=ingredient
            ).distinct()

        return pizzas


class IngredientListApi(ListAPIView):
    queryset = Ingredient.objects.all()
    serializer_class = IngredientSerializer