# Où danser cette nuit ? 🎵

Application mobile (iOS et Android) listant les discothèques de Strasbourg :
horaires, prix d'entrée, prix de la bière, restrictions, situation géographique
et distance depuis votre position.

## Fonctionnalités

- **Liste des discothèques** triées par distance (géolocalisation)
- **Fiche détaillée** : horaires, prix d'entrée, prix de la bière, restrictions,
  adresse, carte et bouton « Itinéraire »
- **Ajouter / modifier / supprimer** une discothèque via le formulaire intégré
- **Données stockées sur l'appareil** (aucun serveur nécessaire pour cette première version)

## Remplir les données

L'application démarre **vide** : ouvrez-la et touchez le bouton **+** pour ajouter
votre première discothèque. Chaque fiche contient :

| Champ          | Exemple                              |
| -------------- | ------------------------------------ |
| Nom            | Le Rhinoclub                         |
| Adresse        | 3 rue du Jeu-des-Enfants, Strasbourg |
| Latitude       | 48.5734                              |
| Longitude      | 7.7521                               |
| Horaires       | Ven–Sam 23h–5h                       |
| Prix d'entrée  | 15                                   |
| Prix de la bière | 6                                  |
| Restrictions   | +18, dress code, pièce d'identité    |
| Téléphone      | 03 88 00 00 00                       |
| Site web       | https://…                            |
| Notes          | Ambiance, musique…                   |

La latitude/longitude peuvent être obtenues en maintenant un appui long sur un
lieu dans Google Maps (ou via « Partager le lieu »). Si elles sont laissées vides,
l'app utilise l'adresse pour le bouton « Itinéraire » et affiche
« distance inconnue » dans la liste.

## Lancer l'application

Prérequis : [Node.js](https://nodejs.org) et l'application **Expo Go** sur votre
téléphone (App Store / Play Store).

```bash
npm install
npx expo start
```

Puis scannez le QR code affiché dans le terminal avec Expo Go (Android) ou
l'appareil photo (iPhone).

## Structure du projet

```
src/
  app/
    _layout.tsx      Navigation principale
    index.tsx        Liste des discothèques (tri par distance)
    club/[id].tsx    Fiche détaillée + carte
    form.tsx         Formulaire d'ajout / modification
  components/
    ClubCard.tsx     Carte de la liste
    ClubMap.tsx      Carte (react-native-maps)
  lib/
    clubs.tsx        État global des discothèques + sauvegarde locale
    storage.ts       Lecture/écriture (AsyncStorage)
    geo.ts           Distance, position, lien « Itinéraire »
    theme.ts         Couleurs et espacements
  types.ts           Modèle de données d'une discothèque
```

## Vérifications

```bash
npx tsc --noEmit   # typage
npx expo lint      # qualité de code
npx expo-doctor    # santé du projet
```

## Charger les lots de lieux prêts à l'emploi

L'écran **Importer** propose des boutons qui ajoutent d'un seul clic des lots de
lieux déjà documentés (adresses, horaires, prix, restrictions, notes) :

| Lot           | Contenu                                                                  |
| ------------- | ------------------------------------------------------------------------ |
| Strasbourg v1 | La Kulture, La Planque, La Péniche Mécanique, Le Barberousse, La Tempête |
| Strasbourg v2 | Le Live Club, Le Karmen Camina, Le Studio Saglio, Le Gold Club, Le K Club (Kehl) |
| Strasbourg v3 | Le KALT, La Salamandre, Le Barco Latino, L'Orée 85, The Drunky Stork Social Club, Le Journal (Kehl) |
| Strasbourg v4 | La Réserve 1862, Le Next Club                                            |
| Strasbourg v5 | La Grenze, L'Elastic Bar, Le Korrigan, Le Rafiot                         |
| Strasbourg v6 | Le R Club, Le Délirium                                                   |
| Strasbourg v7 | Le Hoop, Le Café des Anges, Le Fat Black Pussycat, Le Living Room        |
| Strasbourg v8 | Le Blue Moon, Bar Le Festival                                            |

Soit **30 lieux** au total (Strasbourg + Kehl). Le dédoublonnage est automatique :
si un lieu est déjà dans la liste, il est ignoré. L'écran Importer permet aussi
de coller un tableau CSV (champs séparés par `;`) et de vider toute la liste.

Les lieux qui ferment à 4h ou plus tard portent un badge 🌙 « Ferme à Xh » :
ce sont ceux où finir la nuit.

Convention : quand le prix d'entrée change selon le jour (ex : gratuit le
vendredi, payant le samedi), on l'indique dans le champ **Restrictions**. Quant
à l'heure limite d'entrée, faute d'info officielle, on retient la règle
générale : **dernière entrée environ une heure avant la fermeture**.

Les données sont stockées **sur chaque appareil** : pensez à charger les lots sur
chaque navigateur / téléphone utilisé.

## Mettre l'app en ligne (Vercel, gratuit)

La version web peut être hébergée gratuitement sur Vercel. L'app devient
partageable par un simple lien et la **géolocalisation fonctionne** (HTTPS).

1. Créer un compte gratuit sur [vercel.com](https://vercel.com) avec son compte GitHub
2. Cliquer sur **Add New… → Project** puis autoriser Vercel sur le dépôt
   `ou-danser-cette-nuit` et cliquer **Import**
3. Ne rien changer aux réglages (le fichier `vercel.json` du dépôt configure
   tout) puis cliquer **Deploy**
4. Attendre environ une minute : l'app est en ligne sur
   `https://ou-danser-cette-nuit.vercel.app`

Chaque nouveau commit sur `main` redéploie automatiquement la mise à jour.
