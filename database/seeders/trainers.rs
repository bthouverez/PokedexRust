use laravel::db::seeder;
use laravel::model::create;

use crate::models::Trainer;

const MALE: bool = false;
const FEMALE: bool = true;

#[seeder]
pub async fn trainers() -> laravel::Result<()> {
    create!([
        Trainer {
            name: "Pierre",
            genre: MALE,
            level: 11
        },
        Trainer {
            name: "Ondine",
            genre: FEMALE,
            level: 20
        },
        Trainer {
            name: "Major Bob",
            genre: MALE,
            level: 40
        },
        Trainer {
            name: "Erika",
            genre: FEMALE,
            level: 50
        },
        Trainer {
            name: "Koga",
            genre: MALE,
            level: 60
        },
        Trainer {
            name: "Auguste",
            genre: MALE,
            level: 60
        },
        Trainer {
            name: "Agatha",
            genre: FEMALE,
            level: 987
        },
        Trainer {
            name: "Olga",
            genre: FEMALE,
            level: 60
        },
        Trainer {
            name: "Aldo",
            genre: MALE,
            level: 60
        },
        Trainer {
            name: "Giovanni",
            genre: MALE,
            level: 70
        },
        Trainer {
            name: "Peter",
            genre: MALE,
            level: 987
        },
        Trainer {
            name: "Mehdi",
            genre: MALE,
            level: 9879
        },
        Trainer {
            name: "Morgane",
            genre: FEMALE,
            level: 45
        },
    ])
    .await?;

    Ok(())
}
