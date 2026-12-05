use app::http::handlers::trainers;
use app::models::{Pokemon, Trainer};
use app::seeders;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_index_lists_every_trainer(app: Application) -> laravel::Result<()> {
    Trainer::factory().count(3).create().await?;

    app.get(route!(trainers::index)?)
        .await
        .assert_inertia()
        .component("Trainers/Index")
        .has_count("trainers", 3);

    Ok(())
}

#[laravel::test]
async fn a_trainer_page_shows_the_team(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;
    let trainer = create!(Trainer::factory() { name: "Ondine" }).await?;
    create!(Pokemon::factory() { pokedex_id: 25u64 })
        .recycle(&trainer)
        .await?;

    app.get(route!(trainers::show, &trainer)?)
        .await
        .assert_inertia()
        .component("Trainers/Show")
        .equals("trainer.name", "Ondine")
        .has_count("trainer.pokemons", 1)
        .equals("trainer.pokemons.0.pokedex.name", "Pikachu");

    Ok(())
}

#[laravel::test]
async fn a_trainer_can_be_created(app: Application) -> laravel::Result<()> {
    app.post(route!(trainers::store)?)
        .form([("name", "Sacha"), ("genre", "false"), ("level", "10"), ("image", "")])
        .await
        .assert_redirect();

    app.assert_database_has(
        "trainers",
        json!({ "name": "Sacha", "genre": false, "level": 10, "image": null }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_trainer_needs_valid_input(app: Application) -> laravel::Result<()> {
    app.post(route!(trainers::store)?)
        .from(&route!(trainers::create)?)
        .form([("name", "S"), ("level", "150")])
        .await
        .assert_redirect_to(route!(trainers::create)?)
        .assert_invalid(&["name", "genre", "level"]);

    app.assert_database_count("trainers", 0).await;

    Ok(())
}

#[laravel::test]
async fn a_trainer_can_be_updated(app: Application) -> laravel::Result<()> {
    let trainer = create!(Trainer::factory() { name: "Pierre", level: 11 }).await?;

    app.patch(route!(trainers::update, &trainer)?)
        .form([("name", "Pierre"), ("genre", "false"), ("level", "12"), ("image", "")])
        .await
        .assert_redirect_to(route!(trainers::show, &trainer)?);

    assert_eq!(Trainer::find_or_fail(trainer.id).await?.level, 12);

    Ok(())
}

#[laravel::test]
async fn deleting_a_trainer_releases_its_pokemons(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;
    let trainer = Trainer::factory().create().await?;
    let pokemon = Pokemon::factory().recycle(&trainer).create().await?;

    app.delete(route!(trainers::destroy, &trainer)?)
        .await
        .assert_redirect_to(route!(trainers::index)?);

    app.assert_model_missing(&trainer).await;
    assert_eq!(Pokemon::find_or_fail(pokemon.id).await?.trainer_id, None);

    Ok(())
}
