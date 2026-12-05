import { Link } from '@inertiajs/react';

import { ButtonLink, Card, DeleteButton } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { genreLabel, type Trainer } from '../../types/models';

interface Props {
    trainers: Trainer[];
}

export default function Index({ trainers }: Props) {
    return (
        <AppLayout title="All trainers">
            <div className="mb-6">
                <ButtonLink href="/trainers/create" color="green">
                    + New trainer
                </ButtonLink>
            </div>

            <Card className="overflow-x-auto p-0">
                <table className="w-full text-left">
                    <thead className="border-b-4 border-ink bg-poke-blue text-white">
                        <tr>
                            <th className="px-4 py-3">ID</th>
                            <th className="px-4 py-3">Name</th>
                            <th className="px-4 py-3">Genre</th>
                            <th className="px-4 py-3">Level</th>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody>
                        {trainers.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-4 py-6 text-center">
                                    No trainers registered
                                </td>
                            </tr>
                        )}

                        {trainers.map((trainer) => (
                            <tr
                                key={trainer.id}
                                className="border-b-2 border-ink/10 last:border-0 hover:bg-poke-yellow/20"
                            >
                                <td className="px-4 py-2">{trainer.id}</td>
                                <td className="px-4 py-2">
                                    <Link
                                        href={`/trainers/${trainer.id}`}
                                        className="font-semibold text-poke-blue hover:underline"
                                    >
                                        {trainer.name}
                                    </Link>
                                </td>
                                <td className="px-4 py-2">{genreLabel(trainer.genre)}</td>
                                <td className="px-4 py-2">{trainer.level}</td>
                                <td className="flex justify-end gap-2 px-4 py-2">
                                    <ButtonLink href={`/trainers/${trainer.id}/edit`} color="yellow">
                                        Edit
                                    </ButtonLink>
                                    <DeleteButton href={`/trainers/${trainer.id}`} name={trainer.name} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </AppLayout>
    );
}
