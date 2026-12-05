import { Link } from '@inertiajs/react';

import { ButtonLink, Card, DeleteButton } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { genreLabel, type Trainer } from '../../types/models';

interface Props {
    trainer: Trainer;
}

export default function Show({ trainer }: Props) {
    const pokemons = trainer.pokemons ?? [];

    return (
        <AppLayout title={trainer.name}>
            <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                <Card className="flex flex-col gap-4">
                    {trainer.image && (
                        <img src={trainer.image} alt={trainer.name} className="w-full rounded-xl border-4 border-ink" />
                    )}

                    <dl className="grid grid-cols-2 gap-y-1">
                        <dt className="font-semibold">ID</dt>
                        <dd>{trainer.id}</dd>
                        <dt className="font-semibold">Genre</dt>
                        <dd>{genreLabel(trainer.genre)}</dd>
                        <dt className="font-semibold">Level</dt>
                        <dd>{trainer.level}</dd>
                    </dl>

                    <div className="flex gap-2">
                        <ButtonLink href={`/trainers/${trainer.id}/edit`} color="yellow">
                            Edit
                        </ButtonLink>
                        <DeleteButton href={`/trainers/${trainer.id}`} name={trainer.name} />
                    </div>
                </Card>

                <Card>
                    <h2 className="mb-4 font-display text-3xl tracking-wide">Team ({pokemons.length})</h2>

                    {pokemons.length === 0 ? (
                        <p>This trainer has no pokemon yet.</p>
                    ) : (
                        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                            {pokemons.map((pokemon) => (
                                <li key={pokemon.id}>
                                    <Link
                                        href={`/pokemons/${pokemon.id}`}
                                        className="flex flex-col items-center rounded-xl border-2 border-ink/20 p-2 text-center transition hover:border-ink hover:bg-poke-yellow/20"
                                    >
                                        <img src={pokemon.image} alt={pokemon.pokedex?.name} width={96} height={96} />
                                        <span className="font-semibold">
                                            {pokemon.pokedex?.name}
                                            {pokemon.is_shiny && ' ✨'}
                                        </span>
                                        <span className="text-sm">Level {pokemon.level}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>
            </div>
        </AppLayout>
    );
}
