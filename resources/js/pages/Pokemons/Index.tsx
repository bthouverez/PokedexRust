import { Link } from '@inertiajs/react';

import Pagination from '../../components/Pagination';
import { ButtonLink, Card } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { formatDate, genreLabel, type Paginator, type Pokemon } from '../../types/models';

interface Props {
    pokemons: Paginator<Pokemon>;
}

export default function Index({ pokemons }: Props) {
    return (
        <AppLayout title="All pokemons">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <ButtonLink href="/pokemons/create" color="green">
                    + Capture a pokemon
                </ButtonLink>
                <span className="font-semibold">
                    {pokemons.from}–{pokemons.to} of {pokemons.total}
                </span>
            </div>

            <Card className="mb-6 overflow-x-auto p-0">
                <table className="w-full text-left">
                    <thead className="border-b-4 border-ink bg-poke-blue text-white">
                        <tr>
                            <th className="px-3 py-3">ID</th>
                            <th className="px-3 py-3" />
                            <th className="px-3 py-3">Name</th>
                            <th className="px-3 py-3">Height</th>
                            <th className="px-3 py-3">Weight</th>
                            <th className="px-3 py-3">Life</th>
                            <th className="px-3 py-3">Genre</th>
                            <th className="px-3 py-3">Captured at</th>
                            <th className="px-3 py-3">Level</th>
                            <th className="px-3 py-3">Trainer</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pokemons.data.map((pokemon) => (
                            <tr
                                key={pokemon.id}
                                className="border-b-2 border-ink/10 last:border-0 hover:bg-poke-yellow/20"
                            >
                                <td className="px-3 py-1">{pokemon.id}</td>
                                <td className="px-3 py-1">
                                    <img src={pokemon.image} alt={pokemon.pokedex?.name} width={56} height={56} />
                                </td>
                                <td className="px-3 py-1">
                                    <Link
                                        href={`/pokemons/${pokemon.id}`}
                                        className="font-semibold text-poke-blue hover:underline"
                                    >
                                        {pokemon.pokedex?.name}
                                    </Link>
                                    {pokemon.is_shiny && ' ✨'}
                                </td>
                                <td className="px-3 py-1">{pokemon.height} m</td>
                                <td className="px-3 py-1">{pokemon.weight} kg</td>
                                <td className="px-3 py-1">{pokemon.life}</td>
                                <td className="px-3 py-1">{genreLabel(pokemon.genre)}</td>
                                <td className="px-3 py-1">{formatDate(pokemon.captured_at)}</td>
                                <td className="px-3 py-1">{pokemon.level}</td>
                                <td className="px-3 py-1">
                                    {pokemon.trainer ? (
                                        <Link
                                            href={`/trainers/${pokemon.trainer.id}`}
                                            className="text-poke-blue hover:underline"
                                        >
                                            {pokemon.trainer.name}
                                        </Link>
                                    ) : (
                                        <span className="italic opacity-60">Wild</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>

            <Pagination paginator={pokemons} path="/pokemons" />
        </AppLayout>
    );
}
