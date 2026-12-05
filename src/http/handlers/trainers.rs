use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Pokemon, Trainer};

#[laravel::input(fills = Trainer)]
#[validate(anyone)]
pub struct TrainerForm {
    #[validate(required, min_length(2), max_length(25))]
    pub name: String,
    #[validate(required)]
    pub genre: bool,
    #[validate(required, min_value(1), max_value(99))]
    pub level: i32,
    #[validate(max_length(255))]
    pub image: Option<String>,
}

pub async fn index() -> laravel::Result<Page> {
    let trainers = Trainer::query().order_by(Trainer::id.asc()).get().await?;

    Ok(inertia::render("Trainers/Index", props! { trainers }))
}

pub async fn show(mut trainer: Trainer) -> laravel::Result<Page> {
    trainer.load(Trainer::pokemons.with(Pokemon::pokedex)).await?;

    Ok(inertia::render("Trainers/Show", props! { trainer }))
}

pub async fn create() -> Page {
    inertia::render("Trainers/Create", ())
}

pub async fn store(Valid(input): Valid<TrainerForm>) -> laravel::Result<Redirect> {
    let trainer = create!(Trainer { ..input }).await?;

    inertia::flash("toast", format!("{} joined the Pokédex!", trainer.name))?;

    Ok(redirect!(show, &trainer))
}

pub async fn edit(trainer: Trainer) -> Page {
    inertia::render("Trainers/Edit", props! { trainer })
}

pub async fn update(mut trainer: Trainer, Valid(input): Valid<TrainerForm>) -> laravel::Result<Redirect> {
    update!(trainer { ..input }).await?;

    inertia::flash("toast", format!("{} was updated.", trainer.name))?;

    Ok(redirect!(show, &trainer))
}

pub async fn destroy(trainer: Trainer) -> laravel::Result<Redirect> {
    let name = trainer.name.clone();

    trainer.delete().await?;

    inertia::flash("toast", format!("{name} was deleted."))?;

    Ok(redirect!(index))
}
