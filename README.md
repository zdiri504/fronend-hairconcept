# HairConcept Frontend

Frontend React (Vite + TypeScript) d'une application de salon de coiffure pour hommes.

## Fonctionnalités

- Authentification client (inscription / connexion) avec validation et gestion d'erreurs.
- Authentification séparée client/admin avec gestion du rôle (`client` / `admin`).
- Bouton Google en mode UI (prêt pour OAuth backend).
- Catalogue Services & Forfaits (cartes modernes, prix, durée).
- Module de réservation (service/forfait, coiffeur, créneaux, confirmation).
- E-boutique (produits, ajout/retrait panier, total, persistance locale).
- Espace client (historique rendez-vous, profil modifiable, annulation conditionnelle).
- Navigation React Router avec route protégée pour l'espace client.
- Back-Office admin complet (dashboard, planning, catalogue, utilisateurs).

## Module Admin (Back-Office)

Routes principales :

- `/admin` : dashboard (KPI + graphiques)
- `/admin/planning` : calendrier jour/semaine/mois + validation/refus + blocage créneaux
- `/admin/services` : CRUD services
- `/admin/products` : CRUD produits + stock + promotions
- `/admin/users` : liste clients + profil + historique rendez-vous

## Authentification séparée (Client / Admin)

Pages :

- `/auth/register` : inscription client (nom, email, mot de passe)
- `/auth/login` : connexion client
- `/auth/admin-login` : connexion administrateur (sans inscription publique)
- `/auth/client/forgot-password` : demande reset client
- `/auth/client/reset-password?token=...` : reset client
- `/auth/admin/forgot-password` : demande reset admin
- `/auth/admin/reset-password?token=...` : reset admin

Rôle stocké dans l'utilisateur authentifié :

- `role: "client"` pour les clients
- `role: "admin"` pour le staff

Protection de routes :

- `PrivateRoute` : accès client uniquement (`/client`)
- `AdminRoute` : accès admin uniquement (`/admin/*`)

Blocages croisés :

- Un client est redirigé vers `/client` s'il tente `/admin`
- Un admin est redirigé vers `/admin` s'il tente `/client`

## Structure

```text
src/
	admin/
		components/
			AdminLayout.tsx
			AdminPageHeader.tsx
			DataTable.tsx
			Modal.tsx
			StatCard.tsx
		dashboard/
			DashboardPage.tsx
		planning/
			PlanningPage.tsx
		services/
			ServicesManagementPage.tsx
			adminApi.ts
			types.ts
		products/
			ProductsManagementPage.tsx
		users/
			UsersManagementPage.tsx
	components/
		Navbar.tsx
		SiteLayout.tsx
		PrivateRoute.tsx
		AdminRoute.tsx
	context/
		AuthContext.tsx
		CartContext.tsx
	pages/
		Home.tsx
		ServicesPage.tsx
		BookingPage.tsx
		Shop.tsx
		Contact.tsx
		LoginPage.tsx
		RegisterPage.tsx
		ClientSpacePage.tsx
	services/
		apiClient.ts
		authService.ts
		catalogService.ts
		bookingService.ts
		shopService.ts
		clientService.ts
		mockData.ts
```

## Backend / API REST

Par défaut, le frontend tente les appels vers `http://localhost:5000/api`.
Si l'API n'est pas disponible, les services utilisent des données mock pour continuer à fonctionner.

Le module admin suit la même logique via `src/admin/services/adminApi.ts`.

Pour un exemple backend JWT (Express) : `docs/backend-auth-example.md`.

Vous pouvez configurer l'URL via la variable :

`VITE_API_BASE_URL`

## Lancer le projet

```powershell
cd "C:\Users\USER\OneDrive\Bureau\the-hair-studio-main"
npm install
npm run dev
```

Build production :

```powershell
npx vite build
```

## Vérifier l'auth séparée

```powershell
# Client
npm run dev
# ouvrir /auth/register puis /auth/login et vérifier redirection /client

# Admin
# ouvrir /auth/admin-login et vérifier redirection /admin
```

Tests (si besoin) :

```powershell
npm run test
```
