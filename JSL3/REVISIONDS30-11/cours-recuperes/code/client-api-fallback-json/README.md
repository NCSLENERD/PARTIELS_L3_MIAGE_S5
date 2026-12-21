# Client de l'application de pizzas

## Utiliser l'API Django

Pour charger les données depuis le serveur Django, clonez et démarrez d'abord l'API :

```powershell
git clone https://github.com/dupontdenis/simplePizzaAPIDRF.git
cd simplePizzaAPIDRF
```

Installez les dépendances et préparez le projet en suivant les consignes de son README, puis lancez le serveur Django :

```powershell
py manage.py runserver
```

Le client attend l'API à l'adresse `http://127.0.0.1:8000/api` (notamment `/pizzas/` et `/ingredients/`).

## Lancer le client

Depuis le dossier de ce projet, démarrez un serveur web local :

```powershell
py -m http.server 5500
```

Ouvrez ensuite [http://127.0.0.1:5500](http://127.0.0.1:5500) dans votre navigateur.

## Utiliser les données locales

Si le serveur Django est arrêté ou inaccessible, le client utilise automatiquement les données de `data/pizzas.json` et `data/ingredients.json`. Il n'est donc pas nécessaire de démarrer l'API pour essayer l'application avec ces données locales.
