from django.urls import path
from .views import PizzaListApi, IngredientListApi, PizzaDetailByNameApi


urlpatterns = [
    path("pizzas/<str:name>/", PizzaDetailByNameApi.as_view(), name="detail"),
    path("pizzas/", PizzaListApi.as_view(), name="list"),
    path("ingredients/", IngredientListApi.as_view(), name="ingredients")
]
