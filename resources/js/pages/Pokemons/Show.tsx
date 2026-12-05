import { Link } from '@inertiajs/react';

import { ButtonLink, Card, DeleteButton } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { dexNumber, formatDate, genreLabel, type Pokemon } from '../../types/models';

interface Props {
    pokemon: Pokemon;
    previous: number | null;
    next: number | null;
}

export default function Show({ pokemon, previous, next }: Props) {
    const name = pokemon.pokedex?.name ?? 'Pokemon';

    return (
        <AppLayout title={`${name}${pokemon.is_shiny ? ' ✨' : ''}`}>
            <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                <Card className="flex items-center justify-center">
                    <img src={pokemon.image} alt={name} className="w-full max-w-64 [image-rendering:pixelated]" />
                </Card>

                <Card className="flex flex-col gap-4">
                    <dl className="grid grid-cols-2 gap-y-1">
                        <dt className="font-semibold">ID</dt>
                        <dd>{pokemon.id}</dd>
                        <dt className="font-semibold">Pokédex</dt>
                        <dd>
                            <Link href={`/pokedex/${pokemon.pokedex_id}`} className="text-poke-blue hover:underline">
                                {dexNumber(pokemon.pokedex_id)}
                            </Link>
                        </dd>
                        <dt className="font-semibold">Height</dt>
                        <dd>{pokemon.height} m</dd>
                        <dt className="font-semibold">Weight</dt>
                        <dd>{pokemon.weight} kg</dd>
                        <dt className="font-semibold">Life</dt>
                        <dd>{pokemon.life}</dd>
                        <dt className="font-semibold">Genre</dt>
                        <dd>{genreLabel(pokemon.genre)}</dd>
                        <dt className="font-semibold">Level</dt>
                        <dd>{pokemon.level}</dd>
                        <dt className="font-semibold">Captured at</dt>
                        <dd>{formatDate(pokemon.captured_at)}</dd>
                        <dt className="font-semibold">Trainer</dt>
                        <dd>
                            {pokemon.trainer ? (
                                <Link
                                    href={`/trainers/${pokemon.trainer.id}`}
                                    className="text-poke-blue hover:underline"
                                >
                                    {pokemon.trainer.name}
                                </Link>
                            ) : (
                                <span className="italic">Wild</span>
                            )}
                        </dd>
                    </dl>

                    <div className="flex gap-2">
                        <ButtonLink href={`/pokemons/${pokemon.id}/edit`} color="yellow">
                            Edit
                        </ButtonLink>
                        <DeleteButton href={`/pokemons/${pokemon.id}`} name={name}>
                            Release
                        </DeleteButton>
                    </div>
                </Card>
            </div>

            <div className="mt-6 flex justify-between">
                {previous ? <ButtonLink href={`/pokemons/${previous}`}>« Previous</ButtonLink> : <span />}
                {next && <ButtonLink href={`/pokemons/${next}`}>Next »</ButtonLink>}
            </div>
        </AppLayout>
    );
}
