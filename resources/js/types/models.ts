export interface Pokedex {
    id: number;
    name: string;
    pokemons?: Pokemon[];
    pokemons_count?: number;
}

const sprites = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

export function spriteUrl(id: number, shiny = false): string {
    return `${sprites}/${shiny ? 'shiny/' : ''}${id}.png`;
}

export function artworkUrl(id: number): string {
    return `${sprites}/other/official-artwork/${id}.png`;
}

export function dexNumber(id: number): string {
    return `#${String(id).padStart(3, '0')}`;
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

// Accents, case, spaces and symbols are ignored: "melofee" matches "Mélofée", "nidoran" matches "Nidoran♀".
export function normalize(name: string): string {
    return name
        .toLowerCase()
        .replaceAll('œ', 'oe')
        .normalize('NFD')
        .replace(/[^a-z0-9]/g, '');
}
