Je veux créer le MVP d’une application web appelée TradePilot Journal.

Objectif :
Construire un cockpit de trading pour traders prop firm, avec journal de trades, gestion de comptes prop firms, dashboard de performance et plan de trading.

Stack obligatoire :
- Frontend : React
- Backend : Node.js
- Base de données : Supabase PostgreSQL
- ORM : Prisma
- Authentification : Auth.js
- Styling : Tailwind CSS + DaisyUI
- Icônes : lucide-react
- Graphiques : choisis une librairie adaptée pour dashboard financier/trading, par exemple Recharts ou Tremor/Recharts si compatible
- Validation des données : Zod si utile

Version MVP à construire :
1. Gestion des comptes prop firms
   - créer/modifier/supprimer un compte
   - champs : nom du compte, prop firm, capital initial, capital actuel, objectif de profit, daily loss max, max loss total, statut Safe/Attention/Danger
   - calcul automatique du daily loss restant, max loss restant, objectif restant

2. Journal des trades
   - créer/modifier/supprimer un trade
   - champs : compte lié, symbole, type buy/sell, date, session, prix d’entrée, stop loss, take profit, lot, risque %, PnL, stratégie, émotion, note
   - calcul automatique du RR prévu, RR réel, durée du trade, résultat win/loss/breakeven

3. Dashboard
   - afficher capital actuel, PnL total, winrate, profit factor, drawdown, risque moyen
   - graphique d’évolution du capital
   - performance par stratégie
   - performance par symbole
   - performance par session
   - derniers trades

4. Plan de trading
   - règles de risque : risque max par trade, risque max journalier, perte max hebdomadaire, stop après X pertes consécutives
   - checklist avant trade
   - indicateur “Trading autorisé aujourd’hui : Oui/Non”
   - bloc discipline : respect du plan, série de pertes, alertes

Design :
Créer une interface sombre, moderne, premium, style SaaS fintech/trading.
Utiliser Tailwind CSS + DaisyUI avec un thème custom adapté à TradePilot Journal.
Utiliser une sidebar gauche avec :
Dashboard, Journal, Prop Firms, Plan de trading, Rapports, Connexions.

Utiliser lucide-react pour les icônes.
Utiliser des cartes statistiques, tableaux propres, badges de statut, onglets, boutons, modales et formulaires DaisyUI.
Couleurs fonctionnelles :
- vert = safe/gain
- rouge = danger/perte
- orange = attention
- violet = marque/action principale

Graphiques :
Choisir une librairie adaptée à React pour visualiser :
- courbe d’évolution du capital
- bar chart performance par stratégie
- donut/pie chart répartition win/loss
- stats par session
La librairie doit être simple à intégrer, responsive et compatible avec le thème sombre.

Base de données :
Utiliser Prisma avec Supabase PostgreSQL.
Créer un schéma propre avec au minimum :
- User
- TradingAccount
- Trade
- TradingPlan
- ChecklistItem
- Strategy
- WeeklyReport si utile

Auth :
Configurer Auth.js avec une authentification email/mot de passe ou credentials provider pour le MVP.
Protéger les routes/pages principales.
Lier les données au user connecté.

Instructions :
- Commence par générer la structure complète du projet.
- Configure Tailwind CSS, DaisyUI, Prisma, Supabase et Auth.js.
- Crée les modèles Prisma.
- Crée les routes/API nécessaires.
- Crée les pages React principales.
- Ajoute des données mockées ou seed si nécessaire pour voir le dashboard rapidement.
- L’application doit pouvoir tourner localement.
- Fournis les variables d’environnement nécessaires dans un fichier `.env.example`.
- Donne les commandes d’installation, migration Prisma et lancement du projet.
- Priorise une V1 fonctionnelle et propre plutôt qu’une version parfaite.

Important :
Ne code pas encore TradingView, MT5, IA, import CSV, paiements ou automatisation multi-comptes.
Construis d’abord :
comptes prop firms + journal des trades + dashboard simple + plan de trading.
