import { Link } from '@inertiajs/react';
import { useState } from 'react';

import { inputClass } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { dexNumber, type Pokedex, spriteUrl } from '../../types/models';

interface Props {
    species: Pokedex[];
}

export default function Index({ species }: Props) {
    const [search, setSearch] = useState('');
    const caught = species.filter((entry) => (entry.pokemons_count ?? 0) > 0).length;
    const visible = species.filter(
        (entry) => entry.name.toLowerCase().includes(search.toLowerCase()) || String(entry.id) === search,
    );

    return (
        <AppLayout title="Pokédex">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by name or number…"
                    className={`${inputClass} w-72`}
                />
                <span className="rounded-xl border-4 border-ink bg-white px-4 py-1.5 font-semibold shadow-cartoon">
                    Caught: {caught} / {species.length}
                </span>
            </div>

            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {visible.map((entry) => (
                    <li key={entry.id}>
                        <SpeciesCard entry={entry} />
                    </li>
                ))}
            </ul>

            {visible.length === 0 && <p className="text-center font-semibold">No pokemon matches “{search}”.</p>}
        </AppLayout>
    );
}

function SpeciesCard({ entry }: { entry: Pokedex }) {
    const count = entry.pokemons_count ?? 0;

    return (
        <Link
            href={`/pokedex/${entry.id}`}
            className="group relative flex flex-col items-center rounded-2xl border-4 border-ink bg-white p-3 shadow-cartoon transition hover:-translate-y-1 hover:bg-poke-yellow/30"
        >
            <span className="self-start text-sm font-bold opacity-60">{dexNumber(entry.id)}</span>
            <img
                src={spriteUrl(entry.id)}
                alt={entry.name}
                width={96}
                height={96}
                loading="lazy"
                className={`transition group-hover:scale-110 ${count === 0 ? 'opacity-40 brightness-0' : ''}`}
            />
            <span className="font-semibold">{entry.name}</span>
            {count > 0 && (
                <span className="absolute -top-3 -right-3 grid size-8 place-items-center rounded-full border-4 border-ink bg-poke-red text-xs font-bold text-white">
                    {count}
                </span>
            )}
        </Link>
    );
}
