use laravel::model::{Faker, HasMany, IntoCreate, create, factory, model};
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

#[factory(Trainer)]
pub struct TrainerFactory;

impl TrainerFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Trainer> {
        create!(Trainer {
            name: fake.first_name(),
            genre: fake.boolean(50),
            level: fake.number(1..=99),
        })
    }
}
