import { Form } from '@inertiajs/react';

import TrainerFields from '../../components/TrainerFields';
import { Card, SubmitButton } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import type { Trainer } from '../../types/models';

interface Props {
    trainer: Trainer;
}

export default function Edit({ trainer }: Props) {
    return (
        <AppLayout title={`Update ${trainer.name}`}>
            <Card className="mx-auto max-w-xl">
                <Form action={`/trainers/${trainer.id}`} method="patch" className="flex flex-col gap-4">
                    {({ errors, processing }) => (
                        <>
                            <TrainerFields errors={errors} trainer={trainer} />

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
