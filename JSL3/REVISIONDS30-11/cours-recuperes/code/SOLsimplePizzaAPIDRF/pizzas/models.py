from django.db import models

class Ingredient(models.Model):
    name = models.CharField(max_length=100)
    price = models.DecimalField(
        max_digits=6,
        decimal_places=2
    )
    def __str__(self):
        return self.name

class Pizza(models.Model):
    name = models.CharField(max_length=100)
    ingredients = models.ManyToManyField(
        Ingredient,
        related_name="pizzas"
    )
    img = models.ImageField(
        upload_to="pizzas/",
        null=True,
        blank=True
    )
    def __str__(self):
        return self.name
