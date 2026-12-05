use laravel::model::{BelongsTo, model};
use laravel::time::Timestamp;

use crate::models::{Pokedex, Trainer};

#[model(table = "pokemons")]
pub struct Pokemon {
    pub id: u64,
    pub pokedex_id: u64,
    pub trainer_id: Option<u64>,
    pub height: f64,
    pub weight: f64,
    pub image: String,
    pub life: i32,
    pub genre: bool,
    pub captured_at: Timestamp,
    pub level: i32,
    pub is_shiny: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub pokedex: BelongsTo<Pokedex>,
    #[belongs_to]
    pub trainer: BelongsTo<Option<Trainer>>,
}
