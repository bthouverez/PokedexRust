import type { Trainer } from '../types/models';

import { Field, inputClass } from './ui';

interface Props {
    errors: Partial<Record<string, string>>;
    trainer?: Trainer;
}

export default function TrainerFields({ errors, trainer }: Props) {
    return (
        <>
            <Field label="Name" error={errors.name}>
                <input type="text" name="name" defaultValue={trainer?.name} className={inputClass} />
            </Field>

            <Field label="Genre" error={errors.genre}>
                <select name="genre" defaultValue={trainer ? String(trainer.genre) : ''} className={inputClass}>
                    <option value="">Select option ...</option>
                    <option value="false">Male</option>
                    <option value="true">Female</option>
                </select>
            </Field>

            <Field label="Level" error={errors.level}>
                <input type="number" name="level" defaultValue={trainer?.level} className={inputClass} />
            </Field>

            <Field label="Image URL" error={errors.image}>
                <input type="text" name="image" defaultValue={trainer?.image ?? ''} className={inputClass} />
            </Field>
        </>
    );
}
