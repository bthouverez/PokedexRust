use app::http::handlers::memory;
use app::seeders;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_memory_game_gets_every_species(app: Application) -> laravel::Result<()> {
    app.seed(seeders::pokedex).await;

    app.get(route!(memory::index)?)
        .await
        .assert_inertia()
        .component("Memory")
        .has_count("species", 151);

    Ok(())
}
