use app::http::handlers::pokemons;
use app::models::{Pokemon, Trainer};
use app::seeders;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_index_is_paginated(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;
    Pokemon::factory().wild().count(25).create().await?;

    app.get(route!(pokemons::index)?)
        .await
        .assert_inertia()
        .component("Pokemons/Index")
        .has_count("pokemons.data", 20)
        .equals("pokemons.total", 25)
        .has("pokemons.data.0.pokedex.name");

    Ok(())
}

#[laravel::test]
async fn a_pokemon_page_links_to_its_neighbours(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;
    let pokemons = Pokemon::factory().wild().count(3).create().await?;
    let [first, middle, last] = &pokemons[..] else {
        unreachable!();
    };

    app.get(route!(pokemons::show, middle)?)
        .await
        .assert_inertia()
        .component("Pokemons/Show")
        .equals("pokemon.id", middle.id)
        .equals("previous", first.id)
        .equals("next", last.id);

    Ok(())
}

#[laravel::test]
async fn a_pokemon_can_be_captured(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;
    let trainer = Trainer::factory().create().await?;
    let trainer_id = trainer.id.to_string();

    app.post(route!(pokemons::store)?)
        .form([
            ("pokedex_id", "25"),
            ("trainer_id", trainer_id.as_str()),
            ("height", "0.4"),
            ("weight", "6"),
            ("life", "35"),
            ("genre", "true"),
            ("captured_at", "2026-12-05T13:30:00Z"),
            ("level", "12"),
            ("image", ""),
        ])
        .await
        .assert_redirect();

    app.assert_database_has(
        "pokemons",
        json!({
            "pokedex_id": 25,
            "trainer_id": trainer.id,
            "is_shiny": false,
            "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_pokemon_needs_a_known_species_and_trainer(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;

    app.post(route!(pokemons::store)?)
        .from(&route!(pokemons::create)?)
        .form([
            ("pokedex_id", "999"),
            ("trainer_id", "999"),
            ("height", "0.123"),
            ("weight", "6"),
            ("life", "35"),
            ("genre", "true"),
            ("level", "0"),
        ])
        .await
        .assert_redirect_to(route!(pokemons::create)?)
        .assert_invalid(&["pokedex_id", "trainer_id", "height", "captured_at", "level"]);

    app.assert_database_count("pokemons", 0).await;

    Ok(())
}

#[laravel::test]
async fn a_pokemon_can_be_set_free_and_keep_a_custom_image(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;
    let trainer = Trainer::factory().create().await?;
    let pokemon = create!(Pokemon::factory() { pokedex_id: 133u64 })
        .recycle(&trainer)
        .await?;

    app.patch(route!(pokemons::update, &pokemon)?)
        .form([
            ("pokedex_id", "134"),
            ("trainer_id", ""),
            ("height", "1"),
            ("weight", "29"),
            ("life", "130"),
            ("genre", "false"),
            ("captured_at", "2026-12-05T13:30:00Z"),
            ("level", "36"),
            ("image", "https://example.com/aquali.png"),
            ("is_shiny", "on"),
        ])
        .await
        .assert_redirect_to(route!(pokemons::show, &pokemon)?);

    let pokemon = Pokemon::find_or_fail(pokemon.id).await?;
    assert_eq!(pokemon.pokedex_id, 134);
    assert_eq!(pokemon.trainer_id, None);
    assert!(pokemon.is_shiny);
    assert_eq!(pokemon.image, "https://example.com/aquali.png");

    Ok(())
}

#[laravel::test]
async fn a_pokemon_can_be_released(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;
    let pokemon = Pokemon::factory().wild().create().await?;

    app.delete(route!(pokemons::destroy, &pokemon)?)
        .await
        .assert_redirect_to(route!(pokemons::index)?);

    app.assert_model_missing(&pokemon).await;

    Ok(())
}
