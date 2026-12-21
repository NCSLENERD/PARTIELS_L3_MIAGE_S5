# API Pizza

Une API REST développée avec Django et Django REST Framework. Le projet utilise SQLite pour le développement local.

## Prérequis

- Python 3.13 ou une version plus récente
- Git

## Cloner le projet

Ouvrez PowerShell ou un terminal, puis exécutez les commandes suivantes :

```powershell
git clone <repository-url>
cd simplePizzaAPIDRF
```

Remplacez `<repository-url>` par l'adresse du dépôt fournie par SuperDupont.

## Créer et activer un environnement virtuel

Sous Windows avec PowerShell :

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Si PowerShell bloque l'activation, autorisez-la pour la session en cours, puis réessayez :

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\.venv\Scripts\Activate.ps1
```

Sous macOS ou Linux :

```bash
python3 -m venv .venv
source .venv/bin/activate
```

## Installer les dépendances

Une fois l'environnement virtuel activé, installez les paquets nécessaires au projet :

```bash
python -m pip install -r requirements.txt
```

## Préparer la base de données

Créez les tables de la base SQLite locale en appliquant les migrations Django :

```bash
python manage.py migrate
```

La base de données est propre à votre copie du projet. Pour créer un compte administrateur et ajouter des pizzas ou des ingrédients, exécutez :

```bash
python manage.py createsuperuser
```

Suivez les instructions pour choisir un nom d'utilisateur et un mot de passe. Cette étape est facultative si vous souhaitez seulement explorer l'API.

## Lancer l'API

Lancez le serveur de développement Django :

```bash
python manage.py runserver
```

L'API est accessible à l'adresse `http://127.0.0.1:8000/`. Laissez ce terminal ouvert pendant que vous utilisez l'API. Appuyez sur `Ctrl+C` pour arrêter le serveur.

## Routes de l'API

| Méthode | URL                                                  | Description                                                       |
| ------- | ---------------------------------------------------- | ----------------------------------------------------------------- |
| GET     | `http://127.0.0.1:8000/api/pizzas/`                  | Liste des pizzas                                                  |
| GET     | `http://127.0.0.1:8000/api/pizzas/?ingredient=<nom>` | Pizzas contenant cet ingrédient (recherche insensible à la casse) |
| GET     | `http://127.0.0.1:8000/api/pizzas/<name>/`           | Récupérer une pizza par nom                                       |
| GET     | `http://127.0.0.1:8000/api/ingredients/`             | Liste des ingrédients                                             |
| GET     | `http://127.0.0.1:8000/admin/`                       | Interface d'administration Django                                 |

Par exemple, ouvrez `http://127.0.0.1:8000/api/pizzas/` dans un navigateur ou envoyez une requête depuis un autre terminal :

```bash
curl http://127.0.0.1:8000/api/pizzas/
```

Pour ne récupérer que les pizzas contenant un ingrédient, ajoutez le paramètre `ingredient` :

```bash
curl "http://127.0.0.1:8000/api/pizzas/?ingredient=mozzarella"
```

L'API renvoie des données au format JSON. Les listes seront vides tant que vous n'aurez pas ajouté de pizzas ou d'ingrédients dans l'interface d'administration Django ou par une autre méthode.

## Vérifier le projet

Dans un deuxième terminal, activez l'environnement virtuel et exécutez :

```bash
python manage.py check
python manage.py test
```
