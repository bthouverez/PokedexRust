use laravel::db::seeder;
use laravel::model::create;

use crate::models::User;

mod pokedex;
mod pokemons;
mod trainers;

pub use pokedex::pokedex;
pub use pokemons::pokemons;
pub use trainers::trainers;

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    create!(User::factory() {
        name: "Test User",
        email: "test@example.com",
    })
    .await?;

    pokedex().await?;
    trainers().await?;
    pokemons().await?;

    Ok(())
}
