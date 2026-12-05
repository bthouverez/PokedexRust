use app::http::handlers::pokedex;
use app::models::{Pokedex, Pokemon};
use app::seeders;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_index_lists_the_151_species_with_their_counts(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;
    Pokemon::factory()
        .wild()
        .state(|pokemon, _| pokemon.pokedex_id(1u64))
        .count(2)
        .create()
        .await?;

    app.get(route!(pokedex::index)?)
        .await
        .assert_inertia()
        .component("Pokedex/Index")
        .has_count("species", 151)
        .equals("species.0.name", "Bulbizarre")
        .equals("species.0.pokemons_count", 2)
        .equals("species.1.pokemons_count", 0);

    Ok(())
}

#[laravel::test]
async fn a_species_page_shows_its_specimens_and_neighbours(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;
    Pokemon::factory()
        .wild()
        .state(|pokemon, _| pokemon.pokedex_id(25u64))
        .create()
        .await?;
    let pikachu = Pokedex::find_or_fail(25).await?;

    app.get(route!(pokedex::show, &pikachu)?)
        .await
        .assert_inertia()
        .component("Pokedex/Show")
        .equals("pokedex.name", "Pikachu")
        .has_count("pokedex.pokemons", 1)
        .equals("previous.id", 24)
        .equals("next.id", 26);

    Ok(())
}

#[laravel::test]
async fn the_first_species_has_no_previous(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;

    app.get("/pokedex/1")
        .await
        .assert_inertia()
        .equals("previous", json!(null))
        .equals("next.id", 2);

    Ok(())
}
