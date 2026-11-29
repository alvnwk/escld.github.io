# Site web de l’ESCLD

Site statique bilingue (anglais / français) publié avec GitHub Pages sur **escld.eu**. Pas de framework ni d’étape de compilation : chaque page est un fichier HTML.

## Organisation

```
/                        Site anglais (une page = un dossier avec index.html)
├── index.html           Accueil                      → escld.eu/
├── about/               L’association                → escld.eu/about/
├── councils/            Les conseils                 → escld.eu/councils/
│   ├── constitutional-law/      I   Droit constitutionnel et théorie du droit
│   ├── human-rights/            II  Droits de l’homme et libertés fondamentales
│   ├── european-institutions/   III Institutions et gouvernance européennes
│   ├── international-relations/ IV  Relations internationales et diplomatie
│   ├── climate-environmental-law/ V Droit du climat et de l’environnement
│   ├── students-representation/ VI  Représentation des étudiants
│   └── justice-litigation/      VII Justice et contentieux
├── publications/        Liste des publications + articles (art-….html)
├── members/             Annuaire + cartes de représentant (president.html, vice-president.html…)
├── join/  contact/  legal/  instagram/
├── 404.html             Page d’erreur (bilingue)
├── fr/                  Site français : même arborescence (escld.eu/fr/…)
├── assets/
│   ├── css/             style.css (commun), fonts.css, member-card.css
│   │   └── pages/       styles propres à une page (home, members, publications, article…)
│   ├── js/              main.js (menu, formulaire), lang.js (EN/FR) et scripts de page
│   ├── img/             logo, favicon, image de partage
│   │   └── members/     photos des représentants
│   └── fonts/           polices DM Sans et Playfair Display (licence SIL OFL)
├── about.html, councils.html, …   anciennes adresses : redirigent vers les nouvelles
├── sitemap.xml  robots.txt  CNAME  .nojekyll  .well-known/discord
```

Les liens internes commencent tous par `/` (par exemple `/councils/human-rights/`), ce qui permet de déplacer une page sans casser ses liens.

## Règle d’or : deux langues

Chaque page existe en deux exemplaires : `about/index.html` (anglais) et `fr/about/index.html` (français). Quand vous modifiez un texte, modifiez les deux. Pour une nouvelle page, créez les deux versions et copiez dans le `<head>` les trois lignes `<link rel="alternate" hreflang=…>` d’une page existante en les adaptant.

## Tâches courantes

- **Ajouter un représentant** : copiez `members/president.html` (et sa version `fr/`), changez le nom, la fonction et la photo, puis ajoutez une carte dans `members/index.html` (et `fr/members/index.html`). Les photos vont dans `assets/img/members/` (carrées, 500 × 500 px environ).
- **Ajouter une publication** : placez l’article dans `publications/`, puis copiez le modèle de carte laissé en commentaire dans `publications/index.html` (et sa version française). Pensez à mettre à jour le bloc « Latest publication » de l’accueil.
- **Annoncer un événement** : sur l’accueil, remplacez le bloc `home-events-empty` par la liste donnée en commentaire juste au-dessus (dans les deux langues).
- **Ajouter un conseil** : copiez un dossier de `councils/` (et de `fr/councils/`), puis ajoutez sa carte dans `councils/index.html`.

## Anciennes adresses

`about.html`, `councils.html`, `publications.html`, `join.html`, `contact.html`, `legal.html`, `justice-litigation-council.html` et `instagram.html` ne contiennent plus qu’une redirection vers la nouvelle adresse, pour que les anciens liens partagés fonctionnent toujours. Ils pourront être supprimés dans quelques mois.

## Aperçu local

Depuis ce dossier : `python3 -m http.server 8000`, puis ouvrez `http://localhost:8000`.
