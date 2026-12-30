<div align="center">

<img src="docs/icon.png" width="96" height="96" alt="CodeCrafter" />

# CodeCrafter

**Un cours de programmation qui se joue comme un RPG. Six chapitres, 18 défis, six boss — résolus dans un éditeur qui exécute vraiment votre code.**

[![License: MIT](https://img.shields.io/github/license/muhammertasci11/codecrafter?style=flat-square&label=license)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16.2.6-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Chapters](https://img.shields.io/badge/chapters-6%20%C2%B7%2018%20challenges-22d3ee?style=flat-square)
![Languages](https://img.shields.io/badge/languages-24-8b5cf6?style=flat-square)

[Site web](https://muhammertasci11.github.io/codecrafter/) &nbsp;·&nbsp; [Jouer à la démo](https://codecrafter-chi.vercel.app/game) &nbsp;·&nbsp; [Releases](https://github.com/muhammertasci11/codecrafter/releases) &nbsp;·&nbsp; [Issues](https://github.com/muhammertasci11/codecrafter/issues)

[English](README.md) &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; **Français** &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [日本語](README.ja.md)

</div>

<p align="center">
  <img src="docs/shots/codecrafter-demo.gif" width="900" alt="Démo animée : l'écran d'accueil de CodeCrafter, le choix de la langue, une scène d'introduction, un défi de type quiz, un défi de code saisi dans l'éditeur Monaco et la bannière verte de réussite." />
</p>

<p align="center"><sub>Enregistré depuis la version locale : choisir une langue, lire la scène d'introduction, répondre à un quiz, écrire une ligne de JavaScript dans Monaco et regarder les tests passer au vert.</sub></p>

CodeCrafter enseigne les bases de la programmation comme un jeu de rôle. Six chapitres — bases, boucles, fonctions, tableaux, objets et JavaScript moderne ES6+ — contiennent chacun trois défis et se terminent par un boss en trois étapes. Les défis se résolvent dans **Monaco**, l'éditeur de VS Code, et le bouton Exécuter envoie votre code au serveur, où il est exécuté contre le script de test propre au défi ; la première assertion qui échoue revient dans la zone de sortie. Un chapitre reste verrouillé tant que son boss n'est pas vaincu.

L'interface du jeu est en turc. L'écran d'accueil est traduit en 17 langues d'interface, et le contenu des défis — énoncé, code de départ, script de test et indice — existe pour **24 langages de programmation**. JavaScript, Python et Java sont les trois qui s'exécutent réellement ; les 21 autres portent un contenu de niveau conceptuel.

> **Liens officiels**
>
> - Site web : [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/)
> - Code : [github.com/muhammertasci11/codecrafter](https://github.com/muhammertasci11/codecrafter)
> - Démo hébergée : [codecrafter-chi.vercel.app](https://codecrafter-chi.vercel.app/game) — une version antérieure ; ce dépôt contient la refonte avec Monaco. Il n'existe ni APK ni autre téléchargement officiel.

## Pourquoi CodeCrafter

- **Du vrai code, vraiment exécuté.** Chaque défi fournit un fichier de départ, un script de test et un indice. Votre soumission s'exécute sur le serveur (`/api/run`, `/api/run/python`, `/api/run/java`), et l'erreur affichée est celle produite par votre code.
- **Un cours avec une colonne vertébrale.** Six chapitres se débloquent l'un après l'autre. Chacun se termine par un boss qui pose trois problèmes à la suite derrière une seule barre de vie ; trois étapes franchies ouvrent le chapitre suivant et rapportent un point de compétence.
- **Des systèmes de jeu qui tiennent les comptes.** 18 défis (14 de code, 2 quiz, 2 glisser-déposer), +50 XP et +2 pièces par réussite, cinq énergies qui se régénèrent d'une unité toutes les 10 minutes, séries quotidiennes, huit badges de profil, une boutique de pièces, des cosmétiques et un Codex de cartes à retourner pour le concept de chaque chapitre.
- **24 langages dans une seule base de code.** Un fichier par langage dans `src/lib/challenges/` contient le code de départ, les tests et l'indice des 18 défis : ajouter un langage revient à ajouter un fichier de données, pas à tout réécrire.
- **Se joue sans compte, se synchronise si vous voulez.** La progression vit dans `localStorage`. S'inscrire (nom d'utilisateur et mot de passe hachés avec bcrypt) la synchronise sur le serveur et vous inscrit au classement ; la connexion Google via Firebase est facultative.
- **Le web aujourd'hui, une coque Android dans l'arbre.** L'application est en Next.js 16 (App Router) avec React 19 et Tailwind CSS 4 ; un projet Capacitor se trouve dans `android/`.

## Démarrage rapide

1. **Choisir un langage** — l'écran d'accueil en propose 24, de JavaScript et Python à Haskell et Julia. Votre choix détermine le code de départ, le script de test et l'indice de chaque défi suivant.
2. **Réussir trois défis** — écrire du code, répondre à un quiz ou remettre des instructions dans l'ordre par glisser-déposer. Une mauvaise réponse coûte une énergie sur cinq ; la suivante arrive 10 minutes après la dernière dépensée.
3. **Vaincre le boss** — trois problèmes à la suite derrière une seule barre de vie. Franchir les trois étapes débloque le chapitre suivant, rapporte un point de compétence et affiche la scène d'histoire suivante.
4. **Monter en niveau** — chaque défi réussi rapporte +50 XP et +2 pièces. Pièces et XP s'affichent sur votre profil à côté de la série, des badges et des compétences ; la boutique vend des packs d'énergie, des packs de pièces et la suppression des publicités, et le Codex (onglet « Yetenekler ») contient une carte de concept par chapitre.
5. **Synchroniser (facultatif)** — créez un compte pour enregistrer la progression sur le serveur et apparaître au classement.

## Jouer

| Où | Lien | Ce que vous obtenez |
|---|---|---|
| **Site web** | [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/) | Page d'accueil en anglais et en turc : le GIF de démo, les captures d'écran, la liste des chapitres, le fonctionnement et la FAQ |
| **Démo hébergée** | [codecrafter-chi.vercel.app/game](https://codecrafter-chi.vercel.app/game) | Une **version antérieure** hébergée, d'avant la refonte Monaco ; son démarrage peut prendre 15 à 20 secondes |
| **Version locale** | `npm run dev` → `http://localhost:3000` | Ce code source : l'éditeur Monaco, les trois routes d'exécution, tout ce que montrent les captures |

> **La démo hébergée n'est pas ce code source.** Le déploiement Vercel précède l'éditeur Monaco et le déroulement actuel des chapitres. Lancez le dépôt en local pour voir ce que montrent le GIF et les captures. Les routes d'exécution sont des route handlers Next.js et exigent un serveur Node : un hébergement statique ne suffit pas. Les routes Python et Java demandent en plus `python` et `javac`/`java` dans le `PATH` de la machine.

**Android.** `android/` contient une coque Capacitor (`com.codecrafter.app`) qui charge une URL hébergée, et `.github/workflows/build-apk.yml` est écrit pour produire un APK. Le workflow est actuellement désactivé, aucun APK n'a jamais été publié et la configuration Capacitor pointe encore vers un ancien hébergeur Netlify — considérez la version Android comme inachevée.

## Comment ça marche

```mermaid
flowchart LR
    P["Joueur<br/>navigateur"] --> W["Écran d'accueil<br/>24 langages"]
    W --> C["Chapitre<br/>3 défis"]
    C -->|"Exécuter"| R["POST /api/run<br/>le serveur exécute le code contre les tests"]
    R -->|"réussi"| X["+50 XP · +2 pièces"]
    R -->|"échoué"| E["−1 énergie"]
    C -->|"3 défis réussis"| B["Boss<br/>3 étapes · 3 PV"]
    B -->|"3 étapes franchies"| N["Chapitre suivant débloqué<br/>+1 point de compétence"]
    N --> C
```

- **Écran d'accueil** — choisissez un des 24 langages et une des 17 langues d'interface. Le choix est stocké dans `localStorage` (`codecrafter_language`, `codecrafter_ui_language`) et détermine quel contenu de défi est chargé.
- **Défis** — trois types partagent un même cadre : défis de code (Monaco et bouton Exécuter), défis quiz (choix multiple) et défis glisser-déposer (remettre les instructions dans l'ordre). Trois défis par chapitre, puis le boss.
- **Exécution** — le bouton Exécuter envoie `{ code, tests }` en POST à `/api/run` (JavaScript), `/api/run/python` ou `/api/run/java`. La route réunit les deux chaînes dans un même programme, l'exécute avec un délai maximal et renvoie `{ passed, error }`. Une étape réussie affiche la bannière de réussite du défi et verse la récompense.
- **Énergie et séries** — cinq énergies par défaut. Une mauvaise réponse en coûte une ; une unité se régénère toutes les 10 minutes jusqu'à cinq. Une nouvelle journée de jeu prolonge la série affichée sur le profil.
- **Boss** — trois étapes par boss, une barre de vie. Un essai raté coûte un cœur ; trois étapes franchies terminent le boss, ajoutent un point de compétence et font avancer `currentSection`.
- **Persistance** — `codecrafter_progress` dans `localStorage` pour le jeu local. Avec un compte, `POST /api/progress/sync` enregistre le même objet dans Turso (libSQL), ou dans un fichier SQLite local si Turso n'est pas configuré.

## Fonctionnalités

| Fonctionnalité | Ce qu'elle fait |
|---|---|
| **Éditeur Monaco** | L'éditeur de VS Code avec numéros de ligne, coloration syntaxique pour JavaScript, Python et Java, un thème sombre dédié et un fichier de départ par défi |
| **Des tests qui s'exécutent vraiment** | Chaque défi possède un vrai script de test ; le serveur exécute code et tests ensemble et renvoie le premier message d'échec |
| **Trois types de défis** | Code (14), quiz (2) et glisser-déposer (2) répartis sur six chapitres |
| **Six boss en trois étapes** | Diable de la syntaxe, Monstre de la boucle infinie, Roi du code, Maître des tableaux, Monstre JSON et Titan ES6, chacun avec des indices et une barre de vie |
| **XP, pièces, énergie, séries** | +50 XP et +2 pièces par défi réussi, cinq énergies régénérées, un compteur de série quotidienne |
| **Huit badges** | Succès de profil, du premier défi aux 18 défis et aux six boss |
| **Codex** | Six cartes à retourner — concept d'un côté, exemple de code de l'autre — avec la progression par chapitre |
| **Boutique et cosmétiques** | Packs d'énergie, packs de pièces, suppression des publicités, VIP (prix dans `PurchaseService.ts`), apparences et réglages de publicité |
| **24 langages** | JavaScript, Python et Java avec moteur d'exécution ; 21 autres langages avec code de départ, tests et indices |
| **17 langues d'interface** | L'écran d'accueil choisit sa langue d'interface indépendamment du langage du défi |
| **Comptes et synchronisation** | Inscription nom d'utilisateur/mot de passe haché avec bcrypt, connexion Google Firebase facultative, synchronisation de la progression, classement des 50 premiers |
| **Publicités et paiements** | Emplacements AdSense sur le web si configurés, utilitaires vidéo récompensée et interstitiel, liens de paiement Gumroad et vérification de licence |
| **Web et Android** | Build de production Next.js ; coque Capacitor dans `android/` (aucun APK publié) |

## Captures d'écran

| Carte des chapitres | Éditeur de défi |
|:--:|:--:|
| ![Carte des chapitres](docs/shots/map.jpg) | ![Éditeur de défi](docs/shots/editor.jpg) |

| Combat de boss | Défi réussi |
|:--:|:--:|
| ![Combat de boss](docs/shots/boss.jpg) | ![Défi réussi](docs/shots/challenge.jpg) |

| Codex | Choisir un langage |
|:--:|:--:|
| ![Codex](docs/shots/codex.jpg) | ![Sélecteur de langage](docs/shots/language-select.jpg) |

| Boutique de pièces | Profil |
|:--:|:--:|
| ![Boutique de pièces](docs/shots/shop.jpg) | ![Profil](docs/shots/profile.jpg) |

<sub>Toutes les captures sont des recadrages 1440×900 de la version locale en cours d'exécution (interface du jeu en turc).</sub>

## Architecture

| Composant | Responsabilité |
|---|---|
| `src/app/page.tsx` | La page d'accueil turque de l'application web elle-même |
| `src/app/game/page.tsx`, `src/app/game/client.tsx` | Coque du jeu : routage des vues, navigation, fenêtre de connexion, déclenchement de la synchronisation |
| `src/lib/gameState.tsx` | Contexte React : modèle de progression, logique XP/pièces/énergie/série, liste des langages, persistance `localStorage` |
| `src/lib/gameData.ts` | Six sections, 18 défis, six boss, scènes d'histoire, catalogue de compétences |
| `src/lib/challenges/*.ts` | Un fichier par langage (24 fichiers) : code de départ, tests et indice pour chaque défi |
| `src/lib/codexData.ts`, `src/lib/cosmeticsData.ts` | Cartes de concept du Codex et objets cosmétiques |
| `src/lib/i18n.ts` | 17 traductions d'interface pour l'écran d'accueil et les noms des 24 langages |
| `src/components/ChallengeScreen.tsx` | Cadre de défi et types code, quiz et glisser-déposer |
| `src/components/BossFight.tsx` | Combat de boss en trois étapes avec barre de vie |
| `src/components/SkillTree.tsx` | Le Codex : six cartes de concept à retourner |
| `src/components/Profile.tsx`, `HesabimModal.tsx`, `shop/ShopScreen.tsx` | Profil, badges, boutique, réglage des publicités et achats |
| `src/components/Leaderboard.tsx` | Classement des 50 premiers |
| `src/app/api/run/route.ts`, `run/python/route.ts`, `run/java/route.ts` | Routes d'exécution du code |
| `src/app/api/auth/*`, `progress/sync`, `leaderboard` | Comptes, synchronisation de la progression et classement |
| `src/app/api/payment/*`, `ads/*` | Paiement et vérification Gumroad, points d'accès aux revenus publicitaires |
| `src/lib/db/index.ts` | Connexion Turso / SQLite locale et schéma |
| `src/components/ads/*`, `src/lib/ads/*` | Emplacements AdSense, services publicitaires mobile et web, vidéo récompensée |
| `android/` | Coque Android Capacitor |

**Routes API**

| Route | Méthode | Rôle |
|---|---|---|
| `/api/auth/register`, `/api/auth/login` | POST | Créer un compte ou se connecter ; renvoie un jeton bearer |
| `/api/progress/sync` | GET, POST | Lire ou remplacer la progression enregistrée du joueur connecté |
| `/api/leaderboard` | GET, POST | Les 50 premiers par score, ou soumettre un nouveau score |
| `/api/run`, `/api/run/python`, `/api/run/java` | POST | Exécuter `{ code, tests }` et renvoyer `{ passed, error }` |
| `/api/payment`, `/api/payment/verify` | POST | Lien produit Gumroad, vérification de licence Gumroad |
| `/api/ads/earn`, `/api/ads/withdraw` | POST | Créditer ou retirer des revenus publicitaires sur le compte connecté |

## Exécution du code soumis

Les trois routes d'exécution exécutent tout ce que le navigateur envoie. C'est le principe du jeu, et c'est aussi sa principale limite.

| Route | Langage | Comment s'exécute une soumission | Délai |
|---|---|---|---|
| `POST /api/run` | JavaScript | Contexte `vm` de Node | 2 s |
| `POST /api/run/python` | Python | Fichier `.py` temporaire, processus enfant `python` | 5 s |
| `POST /api/run/java` | Java | Dossier temporaire avec `Main.java`, `javac -d`, puis `java -cp` | 10 s de compilation, 5 s d'exécution |

- **Requête** `{ "code": "...", "tests": "..." }` ; **réponse** `{ "passed": true }` ou `{ "passed": false, "error": "..." }`. Un court programme enveloppe le code et les tests et n'affiche `ALL_TESTS_PASSED` que si tous les tests passent.
- **Un contexte `vm` de Node n'est pas une frontière de sécurité**, un processus enfant non plus. En l'état, une soumission peut lire et écrire les fichiers accessibles au processus serveur, accéder au réseau et consommer du CPU jusqu'au délai maximal. Utilisez cette version pour vous, une classe ou un groupe de confiance — pas comme bac à sable public ouvert.
- **Ce qu'exige un déploiement public** — l'une de ces options : un conteneur jetable par exécution (nsjail, gVisor, Firecracker) ou un service d'exécution tiers ; interdire les sorties réseau et l'écriture de fichiers ; une limite stricte de temps et de mémoire ; une limitation de débit devant les routes.
- **Les comptes sont aussi au niveau démo.** Le jeton bearer est l'encodage base64 de `id:nom`, pas un jeton signé : il peut donc être falsifié. Le score du classement (`10 × défis + 50 × boss`) et les montants de revenus publicitaires sont calculés par le client. N'utilisez pas ici un mot de passe auquel vous tenez. Voir [SECURITY.md](SECURITY.md).

## Construire depuis les sources

Nécessite Node.js 20 ou plus récent. Python 3 et un JDK ne sont nécessaires que pour `/api/run/python` et `/api/run/java`.

```bash
git clone https://github.com/muhammertasci11/codecrafter.git
cd codecrafter
npm install
cp .env.example .env.local   # facultatif : Turso, Gumroad, AdSense
npm run dev                  # http://localhost:3000
```

Pour un build de production : `npm run build`, puis `npm run start`. Sans `TURSO_DATABASE_URL`, les tables sont créées dans `data/codecrafter.db` (modifiable via `DB_PATH`).

| Variable | Effet lorsqu'elle est définie |
|---|---|
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | Comptes, progression et classement sont stockés dans Turso (libSQL) au lieu du fichier SQLite local |
| `GUMROAD_TOKEN`, `GUMROAD_PRODUCT_ID` | `/api/payment` résout l'URL courte Gumroad du produit ; sans elles, la route répond en mode démo avec un lien vers le jeu hébergé |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID`, `NEXT_PUBLIC_ADSENSE_AUTO_ADS`, `NEXT_PUBLIC_ADSENSE_BANNER_SLOT`, `NEXT_PUBLIC_ADSENSE_INTERSTITIAL_SLOT`, `NEXT_PUBLIC_ADSENSE_NATIVE_SLOT` | Emplacements AdSense ; vide signifie aucune publicité affichée |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` | Active le bouton de connexion Google ; vide le masque |

Ne commitez jamais `.env.local`. Les configurations Vercel et Netlify (`vercel.json`, `netlify.toml`) sont dans le dépôt.

## FAQ

**La démo hébergée est-elle identique à ce code source ?** Non. `codecrafter-chi.vercel.app` est un déploiement antérieur à la refonte Monaco. Tout ce que montrent les captures et le GIF provient du dépôt dans son état actuel.

**Qu'est-ce qui est gratuit, qu'est-ce qui est monétisé ?** Le code source est sous licence MIT et le jeu se joue entièrement en local sans aucune clé. La version hébergée porte des emplacements AdSense facultatifs, des packs de pièces et d'énergie, la suppression des publicités à 4,99 $ et un bouton pour le jeu complet à 9,99 $ ; toutes ces surfaces restent masquées ou inertes lorsque leurs variables d'environnement et le produit Gumroad ne sont pas configurés.

**Puis-je jouer sans compte ?** Oui. La progression est enregistrée dans le navigateur. S'inscrire la synchronise sur le serveur, et c'est cette synchronisation qui vous fait entrer au classement.

**Quels langages peuvent réellement s'exécuter ?** JavaScript, Python et Java, via les trois routes d'exécution. Les 21 autres langages (TypeScript, C#, C++, C, Go, Rust, Kotlin, Swift, PHP, Ruby, Scala, Dart, R, Haskell, Lua, Perl, Julia, SQL, Bash, HTML, CSS) disposent d'un code de départ, de tests et d'indices pour les 18 défis, mais appuyer sur Exécuter appelle une route qui n'existe pas encore.

**L'interface est-elle traduite ?** L'écran d'accueil parle 17 langues d'interface. Le reste de l'interface du jeu et les énoncés des défis sont en turc ; le contenu des défis lui-même existe en 24 langues.

**Y a-t-il une application Android ?** Pas en téléchargement. `android/` contient une coque Capacitor et il existe un workflow APK, mais le workflow est désactivé et aucun APK n'a été publié. Le fichier `public/version.json` annonce encore l'URL d'un APK d'une version jamais publiée.

**Pourquoi un combat de boss s'arrête-t-il après trois mauvaises réponses ?** Un boss a trois points de vie et trois étapes. Chaque mauvaise réponse coûte un cœur et une énergie ; perdre les trois cœurs (ou sa dernière énergie) met fin à la tentative. Réessayer relance le boss depuis la première étape avec une barre de vie pleine ; franchir une étape remplit la barre pour la suivante.

**Comment ajouter un langage ou un défi ?** Ajoutez ou modifiez un fichier dans `src/lib/challenges/` (un par langage, indexé par identifiant de défi) et enregistrez l'identifiant dans `src/lib/gameData.ts` et `src/lib/gameState.tsx`. Lisez d'abord [CONTRIBUTING.md](CONTRIBUTING.md) ; les pull requests petits et ciblés sont les plus faciles à relire.

**Le projet se compile-t-il actuellement ?** Oui — `npm run build` se termine avec 15 pages et 11 routes API sur Next.js 16.2.6.

## Feuille de route

Il n'y a pas de calendrier de version fixe. Ce qui est connu comme inachevé, par ordre d'importance approximatif :

- **Isoler les routes d'exécution** (conteneur ou service d'exécution, sorties réseau interdites, limitation de débit) avant d'ouvrir un déploiement au public.
- **Des sessions signées** à la place du jeton bearer base64, et un calcul du score côté serveur pour le classement.
- **Des moteurs d'exécution pour d'autres langages** — le contenu de 21 langages supplémentaires est déjà écrit.
- **Un APK qui s'installe et pointe vers un serveur en ligne** — activer le workflow, mettre à jour `capacitor.config.json` et `public/version.json`.
- **Un écran de compétences** — les points de compétence sont accordés et comptés sur le profil, et six compétences sont définies dans `gameData.ts`, mais aucun écran ne permet encore de les dépenser.

Les idées et rapports de bogues sont suivis dans les [Issues](https://github.com/muhammertasci11/codecrafter/issues).

## Contribuer

Les pull requests et rapports de bogues sont bienvenus. Ouvrez d'abord une issue pour les changements importants, gardez chaque pull request ciblé et expliquez comment vous avez testé. Lancez `npm run build` et `npm run lint` avant d'ouvrir une PR ; pour un changement visuel, ajoutez une capture d'écran. Les modifications de contenu de défi doivent conserver la forme existante (code de départ, tests, indice) pour que les 23 autres fichiers de langage restent alignés. La liste complète est dans [CONTRIBUTING.md](CONTRIBUTING.md).

## Langues

Cette documentation existe en six langues.

[English](README.md) &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; **Français** &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [日本語](README.ja.md)

## Auteur

**[Muhammer Taşçı](https://muhammertasci11.github.io/)** — étudiant en génie mécatronique, développeur logiciel et automation.

## Licence

MIT — voir [LICENSE](LICENSE).
