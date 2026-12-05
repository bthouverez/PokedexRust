export interface Pokedex {
    id: number;
    name: string;
}

export interface Trainer {
    id: number;
    name: string;
    genre: boolean;
    level: number;
    image: string | null;
    pokemons?: Pokemon[];
}

export interface Pokemon {
    id: number;
    pokedex_id: number;
    trainer_id: number | null;
    height: number;
    weight: number;
    image: string;
    life: number;
    genre: boolean;
    captured_at: string;
    level: number;
    is_shiny: boolean;
    pokedex?: Pokedex;
    trainer?: Trainer | null;
}

export function genreLabel(genre: boolean): string {
    return genre ? 'Female' : 'Male';
}
