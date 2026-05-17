```text
FICHE DE ROUTE TECHNIQUE — TradePilot Journal

Objectif :
Construire TradePilot Journal étape par étape, sans dévier de l’objectif principal : créer un cockpit de discipline, performance et gestion du risque pour traders prop firm.

Le projet doit avancer par versions simples, testables et utiles. Chaque étape doit produire une application fonctionnelle avant de passer à la suivante.

STACK TECHNIQUE PRINCIPALE

Frontend :
- React
- Tailwind CSS
- DaisyUI
- lucide-react
- Recharts pour les graphiques

Backend :
- Node.js
- API routes ou serveur Express selon la structure choisie
- Auth.js pour l’authentification

Base de données :
- Supabase PostgreSQL
- Prisma comme ORM

Validation :
- Zod pour sécuriser les données de formulaires et d’API

Déploiement :
- Vercel pour le frontend/fullstack si compatible
- Supabase pour PostgreSQL
- Variables d’environnement sécurisées

PHASE 1 — INITIALISATION DU PROJET

Objectif :
Créer une base technique propre, stable et prête à évoluer.

À faire :
- Créer le projet React.
- Installer Tailwind CSS.
- Installer DaisyUI.
- Configurer un thème sombre personnalisé TradePilot.
- Installer lucide-react.
- Installer Recharts.
- Installer Prisma.
- Configurer Prisma avec Supabase PostgreSQL.
- Installer et configurer Auth.js.
- Créer un fichier `.env.example`.
- Créer la structure des dossiers : components, pages/routes, lib, prisma, hooks, types, utils.

Résultat attendu :
L’application démarre localement, affiche une interface de base, se connecte à la base Supabase et possède une structure claire.

PHASE 2 — MODÈLE DE DONNÉES

Objectif :
Créer les fondations métier de l’application.

Tables principales :
- User
- TradingAccount
- Trade
- TradingPlan
- ChecklistItem
- Strategy
- WeeklyReport

À prévoir dans les modèles :
TradingAccount :
- id
- userId
- accountName
- propFirmName
- accountType
- initialCapital
- currentCapital
- profitTarget
- dailyLossLimit
- maxLossLimit
- status
- createdAt
- updatedAt

Trade :
- id
- userId
- tradingAccountId
- strategyId
- symbol
- direction
- entryPrice
- stopLoss
- takeProfit
- exitPrice
- lotSize
- riskPercent
- plannedRR
- realRR
- pnl
- result
- session
- emotion
- note
- openedAt
- closedAt
- createdAt
- updatedAt

TradingPlan :
- id
- userId
- name
- maxRiskPerTrade
- maxDailyRisk
- maxWeeklyLoss
- stopAfterLosses
- allowedSessions
- allowedSymbols
- minimumRR
- isActive
- createdAt
- updatedAt

Résultat attendu :
Le schéma Prisma est clair, migré vers Supabase, et contient les relations nécessaires.

PHASE 3 — AUTHENTIFICATION

Objectif :
Permettre à chaque trader d’avoir ses propres données sécurisées.

À faire :
- Configurer Auth.js.
- Créer les pages connexion / inscription.
- Protéger les pages principales.
- Relier chaque donnée au user connecté.
- Empêcher l’accès aux données d’un autre utilisateur.
- Préparer la gestion de session côté frontend.

Résultat attendu :
Un utilisateur peut se connecter et voir uniquement ses propres comptes, trades et plans.

PHASE 4 — LAYOUT PRINCIPAL

Objectif :
Créer l’interface de base de l’application.

À faire :
- Créer une sidebar avec :
  - Dashboard
  - Journal
  - Prop Firms
  - Plan de trading
  - Rapports
  - Connexions
  - Paramètres
- Créer un header avec :
  - compte sélectionné
  - capital actuel
  - statut Safe / Attention / Danger
  - période sélectionnée
- Créer les composants UI réutilisables :
  - StatCard
  - StatusBadge
  - DataTable
  - Modal
  - EmptyState
  - ChartCard
  - PageTitle
  - ConfirmDialog

Résultat attendu :
L’application a une navigation propre et une identité visuelle stable.

PHASE 5 — MODULE COMPTES PROP FIRMS

Objectif :
Permettre au trader de créer et suivre ses comptes.

À faire :
- Liste des comptes.
- Création d’un compte.
- Modification d’un compte.
- Suppression d’un compte.
- Détail d’un compte.
- Calculs automatiques :
  - capital actuel
  - objectif restant
  - daily loss restant
  - max loss restant
  - pourcentage de progression
  - statut Safe / Attention / Danger

Règle de statut :
- Safe : compte loin des limites.
- Attention : compte proche d’une limite.
- Danger : compte très proche ou limite dépassée.

Résultat attendu :
Le trader peut gérer ses comptes prop firms et savoir rapidement si chaque compte est en sécurité.

PHASE 6 — MODULE JOURNAL DES TRADES

Objectif :
Créer le cœur de l’application : le journal de trading.

À faire :
- Liste des trades.
- Formulaire d’ajout de trade.
- Modification d’un trade.
- Suppression d’un trade.
- Filtres :
  - compte
  - symbole
  - stratégie
  - résultat
  - session
  - période
- Calculs automatiques :
  - PnL
  - RR prévu
  - RR réel
  - durée du trade
  - résultat win/loss/breakeven
  - risque en argent
- Notes et émotions.
- Lier chaque trade à un compte et une stratégie.

Résultat attendu :
Le trader peut enregistrer ses trades et obtenir des calculs fiables sans tableur externe.

PHASE 7 — DASHBOARD

Objectif :
Transformer les données en décisions claires.

À afficher :
- capital actuel
- PnL total
- winrate
- profit factor
- drawdown
- risque moyen
- gains consécutifs
- pertes consécutives
- évolution du capital
- performance par stratégie
- performance par symbole
- performance par session
- derniers trades

Graphiques :
- courbe d’évolution du capital
- bar chart performance par stratégie
- bar chart performance par session
- pie/donut win/loss/breakeven

Résultat attendu :
Le trader comprend rapidement sa performance et ses points faibles.

PHASE 8 — PLAN DE TRADING

Objectif :
Créer un système de discipline avant la prise de trade.

À faire :
- Création/modification d’un plan.
- Définition des règles :
  - risque max par trade
  - risque max journalier
  - perte max hebdomadaire
  - stop après X pertes consécutives
  - RR minimum
  - sessions autorisées
  - symboles autorisés
- Checklist avant trade.
- Indicateur :
  - Trading autorisé aujourd’hui : Oui / Non
- Raisons de blocage :
  - trop de pertes consécutives
  - daily loss atteint
  - risque proposé trop élevé
  - session non autorisée
  - RR insuffisant

Résultat attendu :
L’application ne se contente pas d’enregistrer les trades, elle aide le trader à respecter son plan.

PHASE 9 — RAPPORTS HEBDOMADAIRES

Objectif :
Aider le trader à progresser semaine après semaine.

À faire :
- Générer un résumé hebdomadaire.
- Afficher :
  - PnL de la semaine
  - winrate
  - meilleure stratégie
  - pire stratégie
  - meilleure session
  - pire session
  - erreurs fréquentes
  - respect du plan
  - points à améliorer
- Sauvegarder les rapports en base.

Résultat attendu :
Le trader obtient un bilan clair pour améliorer sa discipline.

PHASE 10 — IMPORT CSV MT5

Objectif :
Réduire la saisie manuelle des trades.

À faire :
- Upload d’un fichier CSV.
- Mapping des colonnes MT5.
- Prévisualisation avant import.
- Détection des doublons.
- Import des trades dans le journal.
- Association à un compte.

Résultat attendu :
Le trader peut importer son historique MT5 sans tout recopier à la main.

PHASE 11 — WEBHOOK TRADINGVIEW

Objectif :
Connecter TradingView au journal.

À faire :
- Créer une route webhook sécurisée.
- Définir un format JSON d’alerte.
- Recevoir les signaux TradingView.
- Créer automatiquement une entrée dans le journal.
- Marquer le trade comme signal reçu / non exécuté.
- Ajouter des logs d’événements.

Résultat attendu :
Les signaux TradingView arrivent automatiquement dans TradePilot Journal.

PHASE 12 — CONNEXION MT5

Objectif :
Préparer l’automatisation avancée.

À faire :
- Étudier le bridge MT5 le plus adapté.
- Créer un module de connexion séparé.
- Récupérer l’historique des trades.
- Synchroniser les trades clôturés.
- Plus tard, permettre l’exécution optionnelle des ordres.
- Ne jamais exécuter automatiquement sans validation claire du trader.

Résultat attendu :
L’application peut évoluer vers un journal automatique et un cockpit connecté.

PHASE 13 — ALERTES ET MODE DISCIPLINE

Objectif :
Protéger le trader contre les erreurs coûteuses.

À faire :
- Alertes daily loss.
- Alertes max loss.
- Alertes après pertes consécutives.
- Alertes de sur-risque.
- Alertes de surtrading.
- Blocage visuel si trading interdit.
- Historique des alertes.

Résultat attendu :
TradePilot Journal devient un véritable assistant de discipline.

PHASE 14 — IA ET ANALYSE AVANCÉE

Objectif :
Transformer les données en recommandations intelligentes.

À faire plus tard :
- Résumé automatique de la semaine.
- Analyse des erreurs fréquentes.
- Détection des mauvaises habitudes.
- Conseils personnalisés.
- Questions de review après session.
- Suggestions d’amélioration du plan.

Résultat attendu :
L’application aide le trader à progresser, pas seulement à stocker ses données.

RÈGLES DE DÉVELOPPEMENT

Toujours prioriser :
1. Fonctionnel avant parfait.
2. Données fiables avant design avancé.
3. Discipline et risque avant automatisation.
4. MVP simple avant fonctionnalités complexes.
5. Sécurité avant exécution automatique.

Ne pas construire trop tôt :
- TradingView
- MT5
- IA
- paiement
- copier multi-comptes
- automatisation complète
- application mobile

Définition d’une V1 réussie :
La V1 est réussie si un utilisateur peut :
- créer son compte ;
- créer un compte prop firm ;
- ajouter ses trades ;
- voir ses statistiques ;
- consulter son plan de trading ;
- savoir s’il respecte ses règles ;
- savoir si son compte est Safe, Attention ou Danger.

Objectif final :
Construire progressivement un cockpit complet qui aide le trader à protéger son capital, respecter son plan, analyser ses performances et réussir ses challenges prop firms avec plus de discipline.
```