import { Form } from '@inertiajs/react';

import PokemonFields from '../../components/PokemonFields';
import { Card, SubmitButton } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { fromDateTimeLocal, type Pokedex, type Trainer } from '../../types/models';

interface Props {
    pokedex: Pokedex[];
    trainers: Trainer[];
}

export default function Create({ pokedex, trainers }: Props) {
    return (
        <AppLayout title="Capture a pokemon">
            <Card className="mx-auto max-w-3xl">
                <Form
                    action="/pokemons"
                    method="post"
                    transform={(data) => ({ ...data, captured_at: fromDateTimeLocal(String(data.captured_at ?? '')) })}
                    className="flex flex-col gap-4"
                >
                    {({ errors, processing }) => (
                        <>
                            <PokemonFields errors={errors} pokedex={pokedex} trainers={trainers} />

                            <SubmitButton processing={processing}>Capture</SubmitButton>
                        </>
                    )}
                </Form>
            </Card>
        </AppLayout>
    );
}
