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

export interface PaginatorLink {
    url: string | null;
    label: string;
    page?: number;
    active: boolean;
}

export interface Paginator<T> {
    data: T[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    links: PaginatorLink[];
}

export function formatDate(iso: string): string {
    return new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
}

export function toDateTimeLocal(iso: string): string {
    const date = new Date(iso);
    const offset = date.getTimezoneOffset() * 60_000;

    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export function fromDateTimeLocal(value: string): string {
    return value === '' ? '' : new Date(value).toISOString();
}
