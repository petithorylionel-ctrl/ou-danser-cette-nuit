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
