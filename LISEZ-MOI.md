# Pistes : mettre le jeu en ligne gratuitement, avec statistiques

Tout est gratuit : l'hébergement sur GitHub Pages et les statistiques avec GoatCounter.

## 1. Mettre le jeu en ligne (GitHub Pages)

1. Le dépôt GitHub contient les fichiers de ce dossier (`index.html`, `game.js`, `room.js`, `stats.js`, `manifest.webmanifest`, `icon.svg`).
2. Sur GitHub, ouvre le dépôt, puis **Settings → Pages**.
3. Dans **Source**, choisis **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`. Clique sur **Save**.
4. Après une à deux minutes, ton lien apparaît, du type `https://ton-pseudo.github.io/pistes/`.

Tu peux partager ce lien à tout le monde. Ça marche sur ordinateur, téléphone et tablette.
Sur téléphone, « Ajouter à l'écran d'accueil » le transforme en icône, comme une appli.

## 2. Activer les statistiques (GoatCounter)

1. Crée un compte gratuit sur https://www.goatcounter.com/signup et choisis un code, par exemple `pistes`.
   Ton tableau de bord sera alors `https://pistes.goatcounter.com`.
2. Ouvre `stats.js` et remplace `''` par ton code :
   `var GOATCOUNTER_CODE = 'pistes';`
3. Enregistre le fichier sur GitHub. C'est tout.

### Ce que tu verras

- Le nombre de visites et de visiteurs par jour et par heure.
- Les pays, les appareils (téléphone ou ordinateur) et les navigateurs.
- D'où viennent les joueurs (le site qui a partagé ton lien).
- Les événements du jeu, dans la liste des pages (ils commencent par `evt-`) :
  - `evt-partie-lancee` / `evt-partie-reprise` / `evt-nouvelle-partie`
  - `evt-perso-choisi`
  - `evt-affaire-1-resolue` … `evt-affaire-7-resolue`
  - `evt-jeu-termine`
  - `evt-temps-5min`, `evt-temps-15min`, `evt-temps-30min`, `evt-temps-60min` : combien de joueurs ont joué au moins 5, 15, 30 ou 60 minutes.

Les statistiques sont anonymes : pas de nom, pas d'e-mail, pas de cookies.
Tu sais combien de personnes jouent, quand et combien de temps, mais pas qui elles sont.
GoatCounter est gratuit pour un usage personnel ou non commercial.

## Photos

Les photos du jeu sont de vraies photos sous licence libre (CC0, CC BY, CC BY-SA, domaine public), venant de Wikimedia Commons. La liste complète des auteurs et des licences est dans le jeu : Navigateur → bas de la page Flux → « Crédits photos ». Les personnes et comptes du jeu sont fictifs.
