# Pokédex — version Laravel for Rust

Portage en **Laravel for Rust** de l'application Laravel PHP [PokedexORT2627](https://github.com/bthouverez/PokedexORT2627) :

- un CRUD **Trainers** (dresseurs) ;
- un CRUD **Pokemons** (les pokémons « réels », chacun avec sa taille, son poids, son niveau…) ;
- une table **Pokedex** de référence avec les 151 espèces de la version Rouge/Bleu.

Le front utilise la stack standard du framework : **Inertia + React + TypeScript + Tailwind**.

---

## 1. Prérequis (Windows)

| Outil | Pourquoi | Installation |
|---|---|---|
| **Rust** | compilateur + `cargo` (l'équivalent de `composer`) | https://rustup.rs |
| **Visual Studio Build Tools** (charge de travail « Développement Desktop en C++ ») | Rust a besoin de l'éditeur de liens `link.exe` de Microsoft | https://visualstudio.microsoft.com/fr/visual-cpp-build-tools/ |
| **Node.js** (LTS) | compiler le front React/TS avec Vite | https://nodejs.org |
| **PostgreSQL** | la base de données | https://www.postgresql.org/download/windows/ |
| **Git** | — | https://git-scm.com |
| **Laravel CLI** (≥ 0.5) | la commande `laravel` (l'équivalent de `php artisan`) | https://laravel.com/rust/docs/installation |

Vérifier :

```powershell
cargo --version; node --version; laravel --version
```

## 2. Installation

```powershell
git clone <url-du-repo> pokedex
cd pokedex
npm install
laravel key:generate
```

`laravel key:generate` crée le fichier `.env` à partir de `.env.example` et y écrit une clé `APP_KEY`.

Ouvrir `.env` et adapter la connexion à Postgres (mot de passe, port) :

```dotenv
DATABASE_URL=postgres://postgres:MOT_DE_PASSE@127.0.0.1:5432/pokedex
```

Puis créer les tables et les remplir :

```powershell
laravel migrate:fresh --seed
```

Le seeder insère les 151 espèces du Pokédex, 13 dresseurs, 480 pokémons capturés et 20 pokémons sauvages.

Lancer l'application :

```powershell
laravel dev
```

Puis ouvrir http://127.0.0.1:8000. `laravel dev` lance en même temps le serveur Rust (recompilé à chaque modification), Vite pour le front et le worker de queue.

> Le premier `laravel dev` est long (plusieurs minutes) : Cargo compile toutes les dépendances. Les suivants sont rapides.

## 3. Équivalences PHP ↔ Rust

### Commandes

| Laravel PHP | Laravel for Rust |
|---|---|
| `composer install` | (automatique : `cargo` télécharge les crates à la compilation) |
| `php artisan serve` + `npm run dev` | `laravel dev` |
| `php artisan key:generate` | `laravel key:generate` |
| `php artisan make:migration create_x_table` | `laravel make:migration create_x_table` |
| `php artisan migrate` | `laravel migrate` |
| `php artisan migrate:fresh --seed` | `laravel migrate:fresh --seed` |
| `php artisan db:seed` | `laravel db:seed` |
| `php artisan route:list` | `laravel route:list` |
| `php artisan test` | `cargo test` |
| `php artisan list` | `laravel list` |

### Fichiers

| Laravel PHP | Laravel for Rust (ce projet) |
|---|---|
| `routes/web.php` | `src/routes/web.rs` |
| `Route::resource('trainers', TrainerController::class)` | `resource!(trainers);` |
| `app/Http/Controllers/TrainerController.php` | `src/http/handlers/trainers.rs` (une fonction `async` par action) |
| `app/Http/Requests/StoreTrainerRequest.php` | struct `TrainerForm` avec `#[laravel::input]` et `#[validate(...)]`, dans le handler |
| `app/Models/Trainer.php` | `src/models/trainer.rs` (`#[model]`) |
| `database/factories/TrainerFactory.php` | dans le même fichier que le modèle (`#[factory]`) |
| `database/migrations/*.php` | `database/migrations/*.rs` (pas de `down()` : migrations uniquement vers l'avant) |
| `database/seeders/*.php` | `database/seeders/*.rs` (`#[seeder]`) |
| `resources/views/*.blade.php` | `resources/js/pages/**/*.tsx` (composants React rendus via Inertia) |
| `@extends('layout')` | `resources/js/layouts/AppLayout.tsx` |
| `$errors`, `old('name')` | gérés automatiquement par le composant `<Form>` d'Inertia |
| `session()->flash(...)` | `inertia::flash("toast", ...)` |
| `$trainer->pokemons` (lazy loading) | **interdit** : il faut charger explicitement avec `.with(...)` ou `.load(...)` |
| `tests/Feature/*.php` | `tests/*.rs` (`#[laravel::test]`) |

## 4. Modèle de données

```
pokedex                 trainers                 pokemons
--------                --------                 --------
id (n° officiel)        id                       id
name                    name                     pokedex_id  → pokedex.id
                        genre (bool)             trainer_id  → trainers.id (nullable : null = sauvage)
                        level                    height, weight (float)
                        image (nullable)         image, life, genre, level
                                                 captured_at, is_shiny
```

- Un **Trainer** a plusieurs **Pokemons** (`has_many`).
- Un **Pokemon** appartient à une espèce du **Pokedex** et, éventuellement, à un **Trainer** (`belongs_to`).
- Supprimer un dresseur relâche ses pokémons (`trainer_id` passe à `null`, ils deviennent sauvages).

## 5. Tests

```powershell
cargo test
```

Chaque test tourne dans sa propre copie de la base (`pokedex_1`, `pokedex_2`…) : aucun risque d'abîmer vos données de dev.

## 6. Pièges rencontrés sous Windows

### « Accès refusé » sur `target\debug\app.exe`

Windows interdit de remplacer un `.exe` en cours d'exécution. Si `laravel dev` tourne et qu'un autre `cargo` (tests, queue…) recompile en même temps dans le même dossier `target`, la compilation échoue.

- Le script `dev:queue` de `package.json` compile donc dans son propre dossier : `--target-dir target/queue`.
- Pour lancer les tests **pendant** que `laravel dev` tourne :

  ```powershell
  cargo test --target-dir target/test
  ```

### Postgres en français

Avec une installation française, Postgres renvoie ses messages d'erreur en français dans un encodage non UTF-8. Le framework ne reconnaît plus alors des erreurs comme « la base n'existe pas » (ce qui casse notamment la création des bases de test). Solution : passer les messages de Postgres en anglais, une fois pour toutes, dans `psql` en tant que `postgres` :

```sql
ALTER SYSTEM SET lc_messages = 'C';
SELECT pg_reload_conf();
```

### `link.exe` introuvable

Les Build Tools C++ de Visual Studio ne sont pas installés (voir les prérequis). Après l'installation, rouvrir le terminal.

## 7. Documentation

- Laravel for Rust : https://laravel.com/rust/docs
- Inertia : https://inertiajs.com
- Sprites des pokémons : [PokeAPI/sprites](https://github.com/PokeAPI/sprites)
