# Corrections du site escld.eu (2026-11-29)

Copier ces fichiers à la racine du dépôt `escld.github.io` en gardant les mêmes chemins (ils remplacent les anciens), puis **supprimer** dans le dépôt :

- le dossier `.well-know/` (faute de frappe : il manquait le « n »)
- le dossier `https:/` (créé par erreur, contenait `escld.eu/.well-known/discord`)
- le fichier `members/vice-president.html` (ancienne carte, liée nulle part)

Pour la version française, envoyez aussi le dossier `fr/` en entier.

Ce fichier `CORRECTIONS.md` n'est pas à mettre en ligne.

## Corrections urgentes
- `robots.txt`, `sitemap.xml` : vrai domaine `https://escld.eu` (c'était `YOUR-DOMAIN.example`) ; le sitemap liste les 14 pages publiques (il en listait 7).
- `assets/script.js` : le formulaire de contact envoyait les messages à **contact@escld.org** au lieu de contact@escld.eu. Messages du formulaire et du menu traduits en anglais.
- `legal.html` : hébergeur corrigé (GitHub Pages au lieu d'OVH ; OVH reste mentionné pour le domaine et les e-mails) ; texte de modèle supprimé ; section « Personal data » réécrite (contact, adhésion HelloAsso, destinataires, droits, CNIL) ; cookies : Google Fonts et HelloAsso mentionnés ; balise `<<div` cassée réparée.
- `publications/art-cn01-000001-fr.html` : les 11 liens du menu et du pied de page renvoyaient vers des pages 404 (liens relatifs depuis `/publications/`) ; balises `</head><body>` manquantes ajoutées.
- `.well-known/discord` + `.nojekyll` : vérification du domaine pour Discord au bon endroit (`.nojekyll` est nécessaire pour que GitHub Pages publie un dossier qui commence par un point).

## Accessibilité et langue
- `assets/style.css` : texte des cartes « Areas of interest » et chiffres « Students / Europe / Sharing » rendus lisibles (contraste conforme WCAG AA).
- Toutes les pages en anglais déclarées `lang="en"` (elles étaient en `fr`) ; la devise est marquée `lang="fr"` ; « Aller au contenu » → « Skip to content ».
- Descriptions encore en français traduites (about, councils, contact, publications) ; textes alternatifs des photos corrigés (la directrice du conseil des droits de l'homme était décrite comme « vice-président »).
- Menu : la page active est désormais la bonne (« Home » était surligné partout).
- `index.html` : `id="site-directory"` en double → la première section s'appelle `explore`.

## Partage et référencement
- Chaque page : balises Open Graph + carte Twitter (aperçu avec image sur LinkedIn, Instagram, WhatsApp…), lien canonique, icône iPhone.
- `assets/og-image.png` (1200×630) et `assets/apple-touch-icon.png` (180×180) créés.
- `index.html` : données structurées « Organization » (nom, logo, adresse, réseaux) pour Google.
- `404.html` : page d'erreur aux couleurs du site (au lieu de la page grise de GitHub).
- `members/vice-president.html` (ancienne page, liée nulle part) : structure HTML réparée et exclue de Google (`noindex`).

## Design : membres et publications (2e envoi)
- `members/index.html` : annuaire refait. Cartes de même hauteur sur 3 colonnes (2 sur tablette, 1 sur mobile), photo encadrée d'or, fonctions en petites capitales, pied de carte « View digital card » cliquable sur toute la carte, recherche en pilule, chiffres du bandeau en filets dorés. Chiffres corrigés : 03 représentants, 01 bureau exécutif, 02 directeurs de conseil (le « 00 Department coordinator » est retiré). Texte parasite au-dessus de la barre dorée supprimé. Bouton « Join the ESCLD » à la place du lien avec émoji.
- Libellés d'accessibilité faux corrigés (« View no one’s digital card », « View norah b’s… »). Les noms de famille complets cachés dans le moteur de recherche (attribut `data-search`) ont été retirés : seuls les noms affichés (Alvin N., Norah B., Jade B.) restent.
- `members/president.html`, `members/human-rights-and-fundamental-freedoms-council-director.html`, `members/comms-manager.html` : cartes refaites dans la charte du site (bleu nuit, ivoire, or, polices Playfair Display et DM Sans, logo), fonctions listées une par ligne, mandat et statut dans un encadré, lien « All representatives ». Style commun dans le nouveau fichier `assets/member-card.css`. « Comms Manager » devient « Communications Manager ».
- `publications.html` : la dernière publication est mise en avant (grande carte avec panneau bleu nuit, référence CN01-000001, temps de lecture de 8 min, bouton « Read »). Toute la carte est cliquable. Recherche et filtre par conseil restylés, avec un compteur. Le lien « Lire cet article dans une autre version » de l'article (`?council=…`) présélectionne maintenant le bon conseil. Un modèle de carte standard est laissé en commentaire dans le code pour ajouter les prochaines publications.

## Contenu et technique (3e envoi)
- **Six nouvelles pages de conseil** : `constitutional-law-legal-theory-council.html`, `human-rights-fundamental-freedoms-council.html`, `european-institutions-governance-council.html`, `international-relations-diplomacy-council.html`, `climate-environmental-law-council.html`, `students-representation-council.html`. Chacune présente le conseil (numéro romain, accroche, trois axes), quatre domaines d'étude, les questions explorées, sa direction (Alvin N. et Norah B. quand elle est connue, sinon « Position open » avec un lien pour postuler), ses publications et des liens vers les autres conseils.
- `councils.html` : les sept conseils mènent à leur page (toute la carte est cliquable), numérotés de I à VII au lieu des émojis ; les deux cartes « Nothing at the moment » sont remplacées par une carte « Propose a new council ».
- `justice-litigation-council.html` : navigation vers les autres conseils ajoutée.
- `index.html` : la section « Explore the ESCLD », qui faisait doublon avec la recherche, est remplacée par « News, publications and events ». On y trouve la dernière publication, un agenda (vide pour l'instant, avec un modèle en commentaire pour annoncer un événement) et trois raccourcis (adhésion, conseils, membres). Les chiffres « Students / Europe / Sharing » deviennent 07 conseils, 03 représentants et le mandat 2026–27. Les six conseils sont ajoutés au moteur de recherche de l'accueil.
- **Polices hébergées sur le site** : `assets/fonts/` (6 fichiers woff2, licence libre SIL OFL) et `assets/fonts.css`. Plus aucune requête vers Google ; la mention de Google Fonts est retirée des mentions légales.
- **Logo allégé** (`assets/logo-escld.svg`) : 130 Ko → 53 Ko, et 57 Ko → 10 Ko une fois compressé par le serveur, pour un rendu identique.
- **Nouveau favicon** (`assets/favicon.svg`) : la colonne du logo sur fond bleu nuit, lisible à 16 px. L'ancien fichier pesait 190 Ko (image intégrée) ; le nouveau, 1,4 Ko.
- `publications/art-cn01-000001-fr.html` : données structurées « ScholarlyArticle » pour Google.
- `robots.txt` et `sitemap.xml` mis à jour (20 pages).

## Version française et logo (4e envoi)
- **Site complet en français** dans le nouveau dossier `fr/` (19 pages : accueil, association, conseils et leurs 7 pages, publications, membres et cartes, adhésion, contact, mentions légales, Instagram). Adresses : `escld.eu/fr/`, `escld.eu/fr/councils.html`, etc. Le site anglais reste à la racine.
- **Sélecteur EN / FR** dans le menu de chaque page (et en haut des cartes de représentant) : il ouvre la même page dans l'autre langue.
- `assets/lang.js` : le choix fait avec le sélecteur est mémorisé sur l'appareil. Sans choix enregistré, un navigateur réglé en français qui arrive sur une page anglaise est envoyé vers la version française ; une page française n'est jamais redirigée. Les moteurs de recherche ne sont pas redirigés.
- Référencement : chaque page indique sa version dans l'autre langue (`hreflang`), sitemap bilingue (39 adresses), aperçus de partage en `fr_FR` pour le site français.
- L'article (en français) a désormais un menu en français qui mène au site français.
- Noms des conseils en français alignés sur celui de l'article (« Conseil du droit constitutionnel et de la théorie du droit », etc.). Le nom officiel de l'association reste en anglais.
- Fonctions de Norah B. et Jade B. formulées de façon neutre en français (« Direction du Conseil… », « Responsable de la communication ») pour ne pas supposer leur genre. À ajuster si elles préfèrent « Directrice » ou « Chargée de communication ».
- `assets/script.js` : messages du formulaire et du menu dans la langue de la page. 404 bilingue.
- **Logo** : sur l'accueil (anglais et français), le sceau « E. · Law · Diplomacy · Europe » est remplacé par le logo officiel.
- En-tête : le nom de l'association reste sur une ligne ; entre 761 et 1000 px de large, seul le logo s'affiche à gauche pour laisser la place au menu.

### Entretien du site bilingue
Chaque page existe désormais en deux exemplaires : `page.html` (anglais) et `fr/page.html` (français). Quand vous modifiez un texte, modifiez les deux fichiers. Pour une nouvelle page, créez les deux versions et ajoutez dans le `<head>` les trois lignes `<link rel="alternate" hreflang=…>` (copiez-les depuis une page existante).

## À vérifier par l'ESCLD
- Textes des six nouvelles pages de conseil : je les ai rédigés à partir des descriptions de la page Councils, au conditionnel (« may »). À relire et à ajuster par chaque direction.
- Durées de conservation écrites dans les mentions légales (3 ans après le dernier échange, durée d'adhésion + 3 ans) : à confirmer.
