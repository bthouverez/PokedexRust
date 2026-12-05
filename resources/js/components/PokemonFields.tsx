import { type Pokedex, type Pokemon, type Trainer, toDateTimeLocal } from '../types/models';
import { Field, inputClass } from './ui';

interface Props {
    errors: Partial<Record<string, string>>;
    pokedex: Pokedex[];
    trainers: Trainer[];
    pokemon?: Pokemon;
}

export default function PokemonFields({ errors, pokedex, trainers, pokemon }: Props) {
    return (
        <>
            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Species" error={errors.pokedex_id}>
                    <select name="pokedex_id" defaultValue={pokemon?.pokedex_id ?? ''} className={inputClass}>
                        <option value="">Select a pokemon ...</option>
                        {pokedex.map((species) => (
                            <option key={species.id} value={species.id}>
                                #{String(species.id).padStart(3, '0')} {species.name}
                            </option>
                        ))}
                    </select>
                </Field>

                <Field label="Trainer" error={errors.trainer_id}>
                    <select name="trainer_id" defaultValue={pokemon?.trainer_id ?? ''} className={inputClass}>
                        <option value="">Wild (no trainer)</option>
                        {trainers.map((trainer) => (
                            <option key={trainer.id} value={trainer.id}>
                                {trainer.name}
                            </option>
                        ))}
                    </select>
                </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Height (m)" error={errors.height}>
                    <input
                        type="number"
                        step="0.01"
                        name="height"
                        defaultValue={pokemon?.height}
                        className={inputClass}
                    />
                </Field>

                <Field label="Weight (kg)" error={errors.weight}>
                    <input
                        type="number"
                        step="0.01"
                        name="weight"
                        defaultValue={pokemon?.weight}
                        className={inputClass}
                    />
                </Field>

                <Field label="Genre" error={errors.genre}>
                    <select name="genre" defaultValue={pokemon ? String(pokemon.genre) : ''} className={inputClass}>
                        <option value="">Select option ...</option>
                        <option value="false">Male</option>
                        <option value="true">Female</option>
                    </select>
                </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Level" error={errors.level}>
                    <input type="number" name="level" defaultValue={pokemon?.level} className={inputClass} />
                </Field>

                <Field label="Life" error={errors.life}>
                    <input type="number" name="life" defaultValue={pokemon?.life} className={inputClass} />
                </Field>

                <Field label="Captured at" error={errors.captured_at}>
                    <input
                        type="datetime-local"
                        name="captured_at"
                        defaultValue={pokemon ? toDateTimeLocal(pokemon.captured_at) : ''}
                        className={inputClass}
                    />
                </Field>
            </div>

            <Field label="Image URL (leave empty to use the official sprite)" error={errors.image}>
                <input type="text" name="image" defaultValue={customImage(pokemon)} className={inputClass} />
            </Field>

            <label className="flex items-center gap-3 font-semibold">
                <input
                    type="checkbox"
                    name="is_shiny"
                    defaultChecked={pokemon?.is_shiny}
                    className="size-5 accent-poke-red"
                />
                Shiny ✨
            </label>
        </>
    );
}

function customImage(pokemon?: Pokemon): string {
    if (!pokemon || pokemon.image.includes('PokeAPI/sprites')) {
        return '';
    }

    return pokemon.image;
}
