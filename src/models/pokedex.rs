use laravel::model::{HasMany, model};
use laravel::time::Timestamp;

use crate::models::Pokemon;

#[model(table = "pokedex")]
pub struct Pokedex {
    pub id: u64,
    pub name: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub pokemons: HasMany<Pokemon>,
}
