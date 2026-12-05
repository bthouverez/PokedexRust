import { Form } from '@inertiajs/react';

import TrainerFields from '../../components/TrainerFields';
import { Card, SubmitButton } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';

export default function Create() {
    return (
        <AppLayout title="Create trainer">
            <Card className="mx-auto max-w-xl">
                <Form action="/trainers" method="post" className="flex flex-col gap-4">
                    {({ errors, processing }) => (
                        <>
                            <TrainerFields errors={errors} />

                            <SubmitButton processing={processing}>Create</SubmitButton>
                        </>
                    )}
                </Form>
            </Card>
        </AppLayout>
    );
}
