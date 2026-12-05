use laravel::model::{HasMany, model};
use laravel::time::Timestamp;

use crate::models::Pokemon;

#[model]
pub struct Trainer {
    pub id: u64,
    pub name: String,
    pub genre: bool,
    pub level: i32,
    pub image: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub pokemons: HasMany<Pokemon>,
}
