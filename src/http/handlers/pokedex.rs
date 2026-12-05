use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::{Pokedex, Pokemon};

pub async fn index() -> laravel::Result<Page> {
    let species = Pokedex::query()
        .with_count(Pokedex::pokemons)
        .order_by(Pokedex::id.asc())
        .get()
        .await?;

    Ok(inertia::render("Pokedex/Index", props! { species }))
}

pub async fn show(mut pokedex: Pokedex) -> laravel::Result<Page> {
    pokedex.load(Pokedex::pokemons.with(Pokemon::trainer)).await?;

    let previous = Pokedex::query()
        .filter(Pokedex::id.lt(pokedex.id))
        .order_by(Pokedex::id.desc())
        .first()
        .await?;
    let next = Pokedex::query()
        .filter(Pokedex::id.gt(pokedex.id))
        .order_by(Pokedex::id.asc())
        .first()
        .await?;

    Ok(inertia::render("Pokedex/Show", props! { pokedex, previous, next }))
}
