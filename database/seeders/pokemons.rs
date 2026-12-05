use laravel::db::seeder;

use crate::models::{Pokemon, Trainer};

#[seeder]
pub async fn pokemons() -> laravel::Result<()> {
    super::pokedex().await?;
    super::trainers().await?;

    let trainers = Trainer::all().await?;

    Pokemon::factory()
        .count(480)
        .recycle(&trainers)
        .insert()
        .await?;

    Pokemon::factory().wild().count(20).insert().await?;

    Ok(())
}
