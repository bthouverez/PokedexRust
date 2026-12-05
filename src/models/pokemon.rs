use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::{Timestamp, ToSpan};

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

pub fn sprite_url(pokedex_id: u64, is_shiny: bool) -> String {
    let variant = if is_shiny { "shiny/" } else { "" };

    format!("https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/{variant}{pokedex_id}.png")
}

#[factory(Pokemon)]
pub struct PokemonFactory;

impl PokemonFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Pokemon> {
        let pokedex_id = fake.number(1..=151);
        let is_shiny = fake.boolean(10);

        create!(Pokemon {
            pokedex_id,
            trainer: Trainer::factory(),
            height: round(fake.float(0.1..=5.0), 1),
            weight: round(fake.float(0.5..=800.0), 2),
            image: sprite_url(pokedex_id, is_shiny),
            life: fake.number(10..=500),
            genre: fake.boolean(50),
            captured_at: fake.past(365.days()),
            level: fake.number(1..=100),
            is_shiny,
        })
    }

    pub fn wild(self) -> Self {
        self.state(|pokemon, _| pokemon.trainer_id(None::<u64>))
    }
}

fn round(value: f64, decimals: i32) -> f64 {
    let factor = 10f64.powi(decimals);

    (value * factor).round() / factor
}
