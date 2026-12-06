use app::http::handlers::catch_them_all;
use app::seeders;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_game_gets_every_species(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;

    app.get(route!(catch_them_all::index)?)
        .await
        .assert_inertia()
        .component("CatchThemAll")
        .has_count("species", 151);

    Ok(())
}
