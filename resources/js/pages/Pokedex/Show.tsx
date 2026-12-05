import { Link } from '@inertiajs/react';

import { ButtonLink, Card } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { artworkUrl, dexNumber, genreLabel, type Pokedex, type Pokemon, spriteUrl } from '../../types/models';

interface Props {
    pokedex: Pokedex;
    previous: Pokedex | null;
    next: Pokedex | null;
}

export default function Show({ pokedex, previous, next }: Props) {
    const pokemons = [...(pokedex.pokemons ?? [])].sort((a, b) => b.level - a.level);

    return (
        <AppLayout title={`${dexNumber(pokedex.id)} ${pokedex.name}`}>
            <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
                <Card className="flex items-center justify-center bg-poke-blue/10">
                    <img src={artworkUrl(pokedex.id)} alt={pokedex.name} className="w-full max-w-80" />
                </Card>

                <div className="flex flex-col gap-6">
                    <Card className="flex justify-around">
                        <Sprite src={spriteUrl(pokedex.id)} label="Normal" name={pokedex.name} />
                        <Sprite src={spriteUrl(pokedex.id, true)} label="Shiny ✨" name={pokedex.name} />
                    </Card>

                    <Card>
                        <h2 className="mb-3 font-display text-2xl tracking-wide">In the wild world</h2>
                        {pokemons.length === 0 ? (
                            <p className="italic">Nobody has seen a {pokedex.name} yet.</p>
                        ) : (
                            <Stats pokemons={pokemons} />
                        )}
                    </Card>
                </div>
            </div>

            {pokemons.length > 0 && (
                <Card className="mt-6 overflow-x-auto p-0">
                    <table className="w-full text-left">
                        <thead className="border-b-4 border-ink bg-poke-blue text-white">
                            <tr>
                                <th className="px-3 py-3">ID</th>
                                <th className="px-3 py-3" />
                                <th className="px-3 py-3">Level</th>
                                <th className="px-3 py-3">Height</th>
                                <th className="px-3 py-3">Weight</th>
                                <th className="px-3 py-3">Genre</th>
                                <th className="px-3 py-3">Trainer</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pokemons.map((pokemon) => (
                                <tr
                                    key={pokemon.id}
                                    className="border-b-2 border-ink/10 last:border-0 hover:bg-poke-yellow/20"
                                >
                                    <td className="px-3 py-1">
                                        <Link
                                            href={`/pokemons/${pokemon.id}`}
                                            className="font-semibold text-poke-blue hover:underline"
                                        >
                                            {pokemon.id}
                                        </Link>
                                    </td>
                                    <td className="px-3 py-1">
                                        <img src={pokemon.image} alt={pokedex.name} width={48} height={48} />
                                    </td>
                                    <td className="px-3 py-1">
                                        {pokemon.level}
                                        {pokemon.is_shiny && ' ✨'}
                                    </td>
                                    <td className="px-3 py-1">{pokemon.height} m</td>
                                    <td className="px-3 py-1">{pokemon.weight} kg</td>
                                    <td className="px-3 py-1">{genreLabel(pokemon.genre)}</td>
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
            )}

            <div className="mt-6 flex justify-between gap-2">
                {previous ? (
                    <ButtonLink href={`/pokedex/${previous.id}`}>
                        « {dexNumber(previous.id)} {previous.name}
                    </ButtonLink>
                ) : (
                    <span />
                )}
                <ButtonLink href="/pokedex" color="yellow">
                    All species
                </ButtonLink>
                {next ? (
                    <ButtonLink href={`/pokedex/${next.id}`}>
                        {dexNumber(next.id)} {next.name} »
                    </ButtonLink>
                ) : (
                    <span />
                )}
            </div>
        </AppLayout>
    );
}

function Sprite({ src, label, name }: { src: string; label: string; name: string }) {
    return (
        <figure className="flex flex-col items-center">
            <img
                src={src}
                alt={`${name} (${label})`}
                width={120}
                height={120}
                className="[image-rendering:pixelated]"
            />
            <figcaption className="font-semibold">{label}</figcaption>
        </figure>
    );
}

function Stats({ pokemons }: { pokemons: Pokemon[] }) {
    const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
    const levels = pokemons.map((pokemon) => pokemon.level);
    const wild = pokemons.filter((pokemon) => pokemon.trainer === null).length;
    const shiny = pokemons.filter((pokemon) => pokemon.is_shiny).length;

    return (
        <dl className="grid grid-cols-2 gap-y-1">
            <dt className="font-semibold">Known specimens</dt>
            <dd>
                {pokemons.length} ({wild} wild)
            </dd>
            <dt className="font-semibold">Shiny</dt>
            <dd>{shiny}</dd>
            <dt className="font-semibold">Levels</dt>
            <dd>
                {Math.min(...levels)} – {Math.max(...levels)}
            </dd>
            <dt className="font-semibold">Average height</dt>
            <dd>{average(pokemons.map((pokemon) => pokemon.height)).toFixed(2)} m</dd>
            <dt className="font-semibold">Average weight</dt>
            <dd>{average(pokemons.map((pokemon) => pokemon.weight)).toFixed(2)} kg</dd>
        </dl>
    );
}
