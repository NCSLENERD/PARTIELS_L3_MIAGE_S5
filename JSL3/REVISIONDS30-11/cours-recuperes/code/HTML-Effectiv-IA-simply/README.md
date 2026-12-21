# Tableau de triage — Cycle 14

## Origine et objectif

Le code de départ de ce projet vient de [HTML Effectiveness: Editor Triage Board](https://thariqs.github.io/html-effectiveness/18-editor-triage-board.html).

Ce projet est une **proposition de refactorisation** à des fins pédagogiques. Il sépare la structure de la page, les styles, les données et les responsabilités JavaScript dans différents fichiers et dossiers. L'objectif est de rendre le code plus facile à explorer et à étudier, et non de changer le principe du tableau d'origine.

## Fonctionnement de l'application

Le tableau est généré à partir de données. Le fichier [data/test.json](./data/test.json) contient les colonnes, les estimations des tickets, les styles associés aux responsables et les tickets initiaux. Chaque ticket possède un identifiant, un titre, une étiquette, une estimation, un responsable et la clé de sa colonne.

Au démarrage, [js/main.mjs](./js/main.mjs) appelle `fetchBoardData()` dans [js/api.mjs](./js/api.mjs), qui récupère les données avec `fetch()` et renvoie le JSON. Cette séparation permet de remplacer facilement le fichier local par un point d'accès API. `main.mjs` copie ensuite les tickets initiaux dans le tableau `tickets`, qui contient l'état courant, puis appelle `render()`.

La fonction `render()` demande à `renderBoard()`, dans [js/render.mjs](./js/render.mjs), de générer le HTML du tableau. Le moteur de rendu regroupe d'abord les tickets par colonne, puis utilise ces groupes pour créer les cartes et calculer les nombres de tickets et les estimations. `render()` insère le HTML généré dans la page. Lorsqu'une interaction modifie le tableau ou son affichage, l'application rappelle `render()` pour mettre à jour la page.

Le flux principal des données est le suivant :

1. Charger les données initiales depuis le fichier JSON.
2. Conserver la position actuelle des tickets dans le tableau `tickets`.
3. Générer le HTML du tableau à partir des données et du filtre actif.
4. Insérer ce HTML dans la page.
5. Lors d'une interaction, mettre à jour l'état concerné et relancer le rendu.

## 🍕Rendu : `Object.groupBy()`, `map()`, `join()` et chaînes interpolées

Dans `renderBoard()`, `Object.groupBy()` répartit les tickets en groupes selon leur clé de colonne, en un seul passage :

```js
const ticketsByColumn = Object.groupBy(tickets, (ticket) => ticket.col);
```

Le résultat est un objet dont chaque propriété contient le tableau des tickets d'une colonne. Le moteur de rendu réutilise ces tableaux pour afficher les cartes, compter les tickets et calculer les estimations : il n'a donc pas besoin de refaire un `filter()` sur tous les tickets pour chaque colonne. Si `C` désigne le nombre de colonnes et `T` le nombre de tickets, cette approche fait passer le travail de regroupement et de rendu de `O(C × T)` à `O(C + T)`.

Les colonnes sont ensuite parcourues dans l'ordre défini par la configuration. L'expression `ticketsByColumn[column.key] || []` fournit un tableau vide aux colonnes sans ticket : elles sont donc affichées correctement, avec un compte et une estimation à zéro.

Le code de rendu utilise des chaînes de gabarit (template literals) pour rendre le HTML plus lisible :

```js
return `<div class="ttitle">${escapeHtml(ticket.title)}</div>`;
```

Les expressions placées dans `${...}` sont évaluées puis insérées dans la chaîne. Avant d'être ajouté au HTML, le texte dynamique est traité par `escapeHtml()` dans [js/utils.mjs](./js/utils.mjs).

Le moteur de rendu utilise `map()` pour convertir chaque ticket en carte HTML et chaque colonne en HTML. `join("")` rassemble ensuite ces chaînes sans ajouter de séparateur :

```js
const cards = columnTickets
  .map((ticket) => cardTemplate(ticket, activeFilter, ownerClasses))
  .join("");
```

Autrement dit, `map()` crée un résultat pour chaque élément et `join()` rassemble ces résultats dans une seule chaîne, qui peut ensuite être insérée dans la page.

## Filtrer les tickets

Cliquez sur l'étiquette d'un ticket pour filtrer les tickets par cette étiquette. Le gestionnaire de clic enregistre l'étiquette sélectionnée dans `activeFilter` et appelle `render()`. Un nouveau clic sur la même étiquette désactive le filtre.

Le filtre modifie **l'état de l'affichage**, pas les données des tickets. Les tickets qui ne correspondent pas au filtre restent visibles, mais sont estompés. Cliquer sur l'indicateur de filtre dans la barre d'outils désactive également le filtre actif.

## Déplacer des tickets entre les colonnes

Faites glisser une carte de ticket, puis déposez-la dans une autre colonne :

1. Au début du glisser (`dragstart`), l'application lit l'identifiant du ticket sur la carte et le stocke dans `dragId`.
2. Lorsque la carte survole une colonne, l'application autorise le dépôt et met la colonne en évidence.
3. Au dépôt (`drop`), l'application retrouve le ticket dans `tickets` et remplace sa valeur `col` par la clé de la colonne de destination.
4. L'application appelle `render()` : le ticket apparaît dans sa nouvelle colonne et les nombres de tickets ainsi que les estimations sont recalculés.
5. À la fin du glisser (`dragend`), les styles temporaires liés au déplacement sont retirés.

Contrairement au filtrage, le déplacement **modifie les données des tickets en mémoire**. Cette modification n'est enregistrée ni sur un serveur ni dans un fichier. Recharger la page rétablit donc la disposition initiale.

## Autres commandes

- **Reset** recopie les tickets initiaux dans le tableau courant, désactive le filtre et affiche de nouveau le tableau initial.
- **Copy as markdown** utilise `buildMarkdown()` dans [js/utils.mjs](./js/utils.mjs) pour créer un résumé Markdown à partir de la position actuelle des tickets, puis le copie dans le presse-papiers.

## Styles et mise en page

Le projet n'utilise pas Bootstrap : la mise en page est réalisée avec du CSS natif dans [css/style.css](./css/style.css). CSS Grid organise les colonnes du tableau en grille, tandis que Flexbox aligne et répartit les éléments à l'intérieur de la barre d'outils, des colonnes et des cartes. Une règle responsive réduit la grille de quatre colonnes à deux lorsque la fenêtre fait au plus 920 pixels de large. Des propriétés personnalisées CSS (`--ivory`, `--slate`, etc.) centralisent aussi les couleurs et les polices pour faciliter leur réutilisation.

## Organisation du projet

```text
index.html       Structure de la page et liens vers les ressources
css/style.css    Styles visuels et mise en page adaptative
data/test.json   Configuration du tableau et données initiales des tickets
js/main.mjs      Chargement des données, interactions, état et mises à jour de la page
js/api.mjs       Récupération des données initiales avec fetch()
js/render.mjs    Fonctions qui transforment les données du tableau en HTML
js/utils.mjs     Fonctions partagées pour l'échappement HTML et l'export Markdown
```

## Lancer le projet en local

Comme l'application charge le fichier JSON avec `fetch()` et utilise des modules JavaScript, ouvrez-la depuis un serveur web local plutôt que directement avec une URL `file://`. Par exemple, utilisez l'extension Live Server de VS Code et ouvrez `index.html`.
