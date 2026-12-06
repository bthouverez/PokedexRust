use laravel::inertia::{self, Page, props};

use crate::models::Pokedex;

pub async fn index() -> laravel::Result<Page> {
    let species = Pokedex::query().order_by(Pokedex::id.asc()).get().await?;

    Ok(inertia::render("WhosThatPokemon", props! { species }))
}
