use app::http::handlers::whos_that_pokemon;
use app::seeders;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_quiz_gets_every_species(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;

    app.get(route!(whos_that_pokemon::index)?)
        .await
        .assert_inertia()
        .component("WhosThatPokemon")
        .has_count("species", 151);

    Ok(())
}
