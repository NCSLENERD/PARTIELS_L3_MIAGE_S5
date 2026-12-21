# Révision DS Django : où on en est

**DS :** lundi 30 novembre 2026. Il porte sur les modèles/ORM Django et l'API Django REST Framework.
Format probable : code à trous, 10 questions, environ 30 min, comme les DS d'entraînement du prof.

## Ce qui a été fait (vendredi 27/11)
- Récupération du site du prof (https://dupontl3.blogspot.com/) : 150 posts, dont 41 de cette année, et 53 Google Docs.
  - Tout est en texte dans `cours-recuperes/` (`posts-blog/` et `google-docs/`).
  - Pas récupérés : les 2 PDF Drive de l'entraînement DS JS, les images des posts, le code des dépôts GitHub.
- Page de révision interactive (programme, fiches, 48 QCM, 5 exercices de code à trous, 5 exercices à écrire, pièges) :
  - en ligne : https://claude.ai/artifact/25v4YYw1wgtyRhro9m49TW
  - en local : `revision-ds-django.html` (s'ouvre dans un navigateur)

## ⚠️ Erreurs à retravailler (le rappeler à l'utilisateur et le réinterroger dessus)
Pour valider une notion, il faut la réussir **du premier coup** sur un nouvel exemple. Cocher seulement à ce moment-là.
- [ ] **filter ou get sur le côté inverse** : `filter(auteur="George Orwell")` au lieu de `auteur__name=` (sam 28, Q3)
- [ ] **get ou filter** : `Livre.objects.get(auteur=orwell)` alors qu'il y a plusieurs résultats possibles, donc `filter` (dim 29, Q3)
- [ ] **Partir du bon modèle** : `Livre.objects...` pour récupérer des auteurs, alors que le modèle devant `.objects` est ce qu'on récupère (dim 29, Q4)
- [ ] **Le nom dans un filtre inverse** : `livre__` au lieu de `livres__` quand il n'y a que `related_name="livres"` (dim 29, Q4)
- [ ] **PROTECT** : c'est la suppression de l'auteur qui est refusée (`ProtectedError`) (dim 29, Q5, à préciser)
- [ ] **Syntaxe des lookups** : `. startwith` au lieu de `__startswith` (deux underscores, pas de point, avec un s) (DS FK, Q8)
- [x] **OU = `__in`** : il a écrit `or`. Correction : `auteur__name__in=[...]` (DS FK, Q10)
- [x] **Nom exact du champ M2M** : `reine.ingredient.add()` au lieu de `reine.ingredients.add()` (M2M, Q1)
- [x] **`__in` en trop** : `__in` sert seulement pour une liste. Pour une seule valeur, c'est `=` (M2M, Q3a et Q3b ; à force de corriger le OU, il en met partout)
- [x] **Chemin du filtre inverse en M2M** : `pizzas__ingredients` au lieu de `pizzas__name`. Après `pizzas__`, on met le champ de Pizza qu'on teste (M2M, Q3b)
- [x] **Nom de la classe** : `Ingredients` au lieu de `Ingredient` (singulier) (M2M, Q3b)
- [x] **Casse des valeurs** : `"tomate"` et `"reine"` au lieu de `"Tomate"` et `"Reine"` (M2M, Q3)
- [x] **Retirer un lien M2M** : `reine.objects.delete(...)` au lieu de `reine.ingredients.remove(jambon)`. `.objects` n'existe que sur la classe, et `delete()` supprime l'objet entier (M2M, Q4a)
- [x] **ET en M2M** : il a écrit `&&` (du JS) dans un filter. Correction : `.filter(A).filter(B)` enchaînés (M2M, Q4b)
- [ ] **`models.Model`** : il a écrit `models.Models` (DS pizzas, Q1)
- [ ] **`ManyToManyField`** : il a écrit `ManyToMany` sans `Field` ; tous les champs finissent par Field sauf `ForeignKey` (DS pizzas, Q2)
- [ ] **create ou get** : `get` pour un objet à créer. `create` = nouveau, `get` = déjà en base (DS pizzas, Q3)
- [ ] **Orthographe de `distinct()`** : il a écrit « distctin » (DS pizzas, Q8)
- [ ] **Sérialiseur : `serializers.ModelSerializer`** (module avec s, classe sans s, comme `models.Model`), `model = Auteur` avec majuscule, `:` après class, les 2 imports. Erreur répétée en Q1 et Q1 bis (Q1 bis : `serializer.ModelSerializers`, `auteur`, import du modèle manquant). La structure Meta est OK.
- [ ] **APIView : sérialiser la variable** : `PizzaSerializer(Pizza)` au lieu de `PizzaSerializer(pizza)` (DRF, Q2)
- [ ] **`Response(serializer.data)`** : il a écrit `serializer.ModelSerializer` au lieu de `.data` (DRF, Q2)
- [ ] **`many=True`** : ne le connaissait pas ; à mettre quand on sérialise plusieurs objets dans une APIView (DRF, Q3)
- [ ] (détail) Relire ses chaînes : faute de frappe « Geprge » → QuerySet vide sans erreur

## Ce qui tombe
- **Modèles / ORM :** ForeignKey + on_delete, ManyToManyField, related_name et related_query_name, _set, create, get, filter, exclude, order_by, count, exists, distinct, add, remove ; les lookups `__` (gt, gte, lt, lte, in, startswith, icontains, isnull) ; ET = `.filter().filter()`, OU = `__in` + `distinct()`.
- **API DRF :** ModelSerializer, Meta, serializer imbriqué, many=True, APIView, Response, RetrieveAPIView, ListAPIView, get_queryset, lookup_field, path, `<int:pk>`, as_view(), include, self.kwargs vs query_params, CORS, client fetch (response.ok, textContent).
- **Probable :** DS JS, remplacer les ids d'ingrédients par les objets (map, find, Object.fromEntries).
- **Hors DS :** formulaires, ModelForm, templates, Bootstrap, projets à rendre, bases de JS, Node et MongoDB.

## Programme
- [ ] Ven 27 : fiche ForeignKey, DS ForeignKey du prof, QCM « Modèles »
- [ ] Sam 28 : ManyToMany, DS many-to-many du prof, QCM ORM, code à trous A et B, exercice à écrire 1
- [ ] Dim 29 : API DRF (APIView → vues génériques, multi-modèle OU/ET, CORS, fetch), code à trous C, D et E, exercices à écrire 2 à 5
- [ ] Lun 30 matin : relire les pièges, refaire tout le QCM

## Séance du sam 28/11 (en cours)
- Fiche ForeignKey du prof : `cours-recuperes/google-docs/Fiche mémo  Many-to-many p__1ew4veR7WVJ.txt` (malgré son nom, c'est la fiche ForeignKey). Son modèle a `related_name="livres"` ET `related_query_name="livre"`.
- Notions déjà expliquées : sens direct et sens inverse ; get, filter et first (un QuerySet n'a pas de `.auteur`) ; `Auteur` (la classe), `auteur` (le champ) et `auteur` (une variable) ; `if livre:` (None compte comme faux).
- Échauffement : Q1 ✅ `Auteur.objects.get(name=...)` ; Q2 ✅ `orwell.livres.all()` ; Q3 ❌ il a écrit `filter(auteur="George Orwell")`, corrigé en `auteur__name=` ou `auteur=orwell`. 

## Séance du dim 29/11
- Échauffement refait depuis la Q1 : Q1 ✅, Q2 ✅, Q3 ❌ `get` au lieu de `filter`, puis ✅ `auteur__name` (faute de frappe dans la chaîne), Q4 ❌ (parti de `Livre` et écrit `livre__`), corrigé en `Auteur.objects.filter(livres__title="1984")`, Q5 ✅ (PROTECT à préciser : c'est la suppression de l'auteur qui est refusée).
- Revu : related_name, related_query_name et le cas par défaut (`livre_set` depuis un objet, `livre__` dans un filtre), tableau des on_delete.
- **DS ForeignKey du prof fait : 8/10** (Q8 et Q10 ratées ; Q9 juste avec `livres__`, piège évité).
- M2M Q1 : les create sont justes, mais `ingredient` au lieu de `ingredients` dans le add.
- M2M Q2 ✅ 2/2. M2M Q3 ❌ 0/2 (`__in` en trop, `Ingredients`, `pizzas__ingredients`, casse).
- M2M Q3 bis ✅ 3/3 : 4 notions validées (oubli d'une parenthèse fermante, et `.distinct()` à penser avec `__in`).
- Question annexe : `tomate.pizzas.all()` et `Pizza.objects.filter(ingredients__name=...)` donnent le même résultat, tableau comparatif vu.
- M2M Q4 ❌ 0/2 (remove, ET).
- M2M Q4 bis ✅ 3/3 : remove, ET et nom du champ M2M validés. Questions rapides M2M terminées. 
- **DS pizzas du prof fait : 6/10** (Q1 à Q3 ratées sur les noms, Q8 « distctin » ; requêtes Q4 à Q7, Q9 et Q10 justes). OU = `__in` validé.
- Point faible : la précision des noms (orthographe, singulier/pluriel, suffixe Field), plus la logique des requêtes.
- DRF commencé : vue d'ensemble (sérialiseur, APIView ou générique, route), DRF = Django REST Framework. Q1 et Q1 bis sérialiseur : structure OK, mais erreurs de s et de majuscule à chaque fois (voir la liste).
- DRF Q2 APIView detail : 4/6 trous. Q3 APIView liste : `many=True` inconnu.
- **Arrêt à 00h30, à reprendre à la Q4 DRF (vues génériques, code à trous : RetrieveAPIView / queryset / serializer_class / ListAPIView).**
- **Lun 30 matin : 2 h de révision prévues.** Suite du DRF : vues génériques (RetrieveAPIView, ListAPIView, lookup_field, get_queryset), urls (path, `<int:pk>`, as_view, include, ordre des routes), query_params vs kwargs, sérialiseur imbriqué, fetch ; puis la liste d'erreurs.
- **Échauffement FK terminé. Prochaine étape : le QCM « Rechercher et filtrer » (google-docs/QCM et exercices…1EfIORL_qT7.txt), puis l'API DRF.**

## L'échauffement ForeignKey
```python
class Auteur(models.Model):
    name = models.CharField(max_length=100)

class Livre(models.Model):
    title = models.CharField(max_length=200)
    auteur = models.ForeignKey(Auteur, on_delete=models.CASCADE, related_name="livres")
```
1. Récupérer l'auteur « George Orwell » (un seul objet).
2. À partir de cet objet, récupérer tous ses livres.
3. Récupérer les livres d'Orwell en partant de `Livre`.
4. Les auteurs qui ont écrit « 1984 » (attention au nom dans le filtre).
5. Que deviennent les livres si on supprime Orwell ? Et avec `models.PROTECT` ?

Ensuite : les exercices ManyToMany (pizzas et ingrédients).

## Piège repéré dans le corrigé du prof
Dans le corrigé du DS ForeignKey (Q9), le prof écrit `Auteur.objects.filter(livre__title="1984")` alors que son modèle n'a que `related_name="livres"`.
Avec ce modèle, il faut écrire `livres__title`. `livre__` ne marche que si `related_query_name="livre"` est défini.
