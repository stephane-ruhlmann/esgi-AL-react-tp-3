# ESGI AL - TPs React

Ce repository contient les travaux pratiques du cours React pour la filière Architecture Logicielle de l'ESGI.

## Organisation

Chaque TP est organisé sur sa propre branche avec un commit de **setup** (point de départ) et un commit de **solution** :

| TP | Branche | Description |
|----|---------|-------------|
| TP 3 | `main` | TP session 3 |
| TP 4 | `tp-4` | TP session 4 |
| TP 5 | `tp-5` | TP session 5 |

## Utilisation

1. Cloner le repository :
   ```bash
   git clone git@github.com:stephane-ruhlmann/esgi-AL-react-tp.git
   ```

2. Se placer sur la branche du TP souhaité :
   ```bash
   git checkout tp-4
   ```

3. Installer les dépendances et lancer le projet :
   ```bash
   pnpm install
   pnpm dev
   ```

## Stack technique

- React + TypeScript
- Vite
- ESLint + Prettier
