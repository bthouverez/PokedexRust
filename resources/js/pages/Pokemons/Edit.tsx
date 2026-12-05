import { Form } from '@inertiajs/react';

import PokemonFields from '../../components/PokemonFields';
import { Card, SubmitButton } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { fromDateTimeLocal, type Pokedex, type Pokemon, type Trainer } from '../../types/models';

interface Props {
    pokemon: Pokemon;
    pokedex: Pokedex[];
    trainers: Trainer[];
}

export default function Edit({ pokemon, pokedex, trainers }: Props) {
    return (
        <AppLayout title={`Update pokemon #${pokemon.id}`}>
            <Card className="mx-auto max-w-3xl">
                <Form
                    action={`/pokemons/${pokemon.id}`}
                    method="patch"
                    transform={(data) => ({ ...data, captured_at: fromDateTimeLocal(String(data.captured_at ?? '')) })}
                    className="flex flex-col gap-4"
                >
                    {({ errors, processing }) => (
                        <>
                            <PokemonFields errors={errors} pokedex={pokedex} trainers={trainers} pokemon={pokemon} />

                            <SubmitButton color="yellow" processing={processing}>
                                Update
                            </SubmitButton>
                        </>
                    )}
                </Form>
            </Card>
        </AppLayout>
    );
}
