from django.urls import path

from .views import (
    PizzaListApi,
    PizzaDetailByNameApi,
    IngredientListApi, 
)

urlpatterns = [
    path("pizzas/", PizzaListApi.as_view(), name="pizza-list"),
    path(
        "pizzas/<str:name>/",
        PizzaDetailByNameApi.as_view(),
        name="pizza-detail",
    ),
    path(
        "ingredients/",
        IngredientListApi.as_view(),
        name="ingredient-list",
    ),
]