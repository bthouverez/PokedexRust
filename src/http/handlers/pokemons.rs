use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::Timestamp;

use crate::models::{Pokedex, Pokemon, Trainer, sprite_url};

#[laravel::input(fills = Pokemon)]
#[validate(anyone)]
pub struct PokemonForm {
    #[validate(required, exists(Pokedex::id), label = "species")]
    pub pokedex_id: u64,
    #[validate(exists(Trainer::id), label = "trainer")]
    pub trainer_id: Option<u64>,
    #[validate(required, decimal(0, 2), min_value(0.1), max_value(20))]
    pub height: f64,
    #[validate(required, decimal(0, 2), min_value(0.1), max_value(1000))]
    pub weight: f64,
    #[fill(skip)]
    #[validate(max_length(255))]
    pub image: Option<String>,
    #[validate(required, min_value(1))]
    pub life: i32,
    #[validate(required)]
    pub genre: bool,
    #[validate(required)]
    pub captured_at: Timestamp,
    #[validate(required, min_value(1), max_value(100))]
    pub level: i32,
    #[serde(default)]
    pub is_shiny: bool,
}

impl PokemonForm {
    fn image(&self) -> String {
        self.image
            .clone()
            .unwrap_or_else(|| sprite_url(self.pokedex_id, self.is_shiny))
    }
}

pub async fn index() -> laravel::Result<Page> {
    let pokemons = Pokemon::query()
        .with((Pokemon::pokedex, Pokemon::trainer))
        .order_by(Pokemon::id.asc())
        .paginate(20)
        .await?
        .on_each_side(1);

    Ok(inertia::render("Pokemons/Index", props! { pokemons }))
}

pub async fn show(mut pokemon: Pokemon) -> laravel::Result<Page> {
    pokemon.load((Pokemon::pokedex, Pokemon::trainer)).await?;

    let previous = Pokemon::query()
        .filter(Pokemon::id.lt(pokemon.id))
        .order_by(Pokemon::id.desc())
        .value(Pokemon::id)
        .await?;
    let next = Pokemon::query()
        .filter(Pokemon::id.gt(pokemon.id))
        .order_by(Pokemon::id.asc())
        .value(Pokemon::id)
        .await?;

    Ok(inertia::render("Pokemons/Show", props! { pokemon, previous, next }))
}

pub async fn create() -> laravel::Result<Page> {
    let (pokedex, trainers) = choices().await?;

    Ok(inertia::render("Pokemons/Create", props! { pokedex, trainers }))
}

pub async fn store(Valid(input): Valid<PokemonForm>) -> laravel::Result<Redirect> {
    let pokemon = create!(Pokemon {
        image: input.image(),
        ..&input
    })
    .await?;

    inertia::flash("toast", "Pokemon captured!")?;

    Ok(redirect!(show, &pokemon))
}

pub async fn edit(pokemon: Pokemon) -> laravel::Result<Page> {
    let (pokedex, trainers) = choices().await?;

    Ok(inertia::render("Pokemons/Edit", props! { pokemon, pokedex, trainers }))
}

pub async fn update(mut pokemon: Pokemon, Valid(input): Valid<PokemonForm>) -> laravel::Result<Redirect> {
    update!(pokemon {
        image: input.image(),
        ..&input
    })
    .await?;

    inertia::flash("toast", "Pokemon updated.")?;

    Ok(redirect!(show, &pokemon))
}

pub async fn destroy(pokemon: Pokemon) -> laravel::Result<Redirect> {
    pokemon.delete().await?;

    inertia::flash("toast", "Pokemon released.")?;

    Ok(redirect!(index))
}

async fn choices() -> laravel::Result<(Vec<Pokedex>, Vec<Trainer>)> {
    let pokedex = Pokedex::query().order_by(Pokedex::id.asc()).get().await?;
    let trainers = Trainer::query().order_by(Trainer::name.asc()).get().await?;

    Ok((pokedex, trainers))
}
