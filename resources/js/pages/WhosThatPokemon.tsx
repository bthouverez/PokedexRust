import { Link } from '@inertiajs/react';
import { type FormEvent, useEffect, useRef, useState } from 'react';

import { inputClass } from '../components/ui';
import AppLayout from '../layouts/AppLayout';
import { artworkUrl, dexNumber, type Pokedex, spriteUrl } from '../types/models';

interface Props {
    species: Pokedex[];
}

interface Round {
    species: Pokedex;
    correct: boolean;
}

const BEST_STREAK_KEY = 'whos-that-pokemon.best-streak';

export default function WhosThatPokemon({ species }: Props) {
    const [current, setCurrent] = useState<Pokedex | null>(null);
    const [guess, setGuess] = useState('');
    const [result, setResult] = useState<boolean | null>(null);
    const [hint, setHint] = useState(false);
    const [streak, setStreak] = useState(0);
    const [best, setBest] = useState(0);
    const [history, setHistory] = useState<Round[]>([]);
    const input = useRef<HTMLInputElement>(null);
    const replay = useRef<HTMLButtonElement>(null);

    const revealed = result !== null;
    const score = history.filter((round) => round.correct).length;

    useEffect(() => {
        setBest(Number(localStorage.getItem(BEST_STREAK_KEY) ?? 0));
        setCurrent(pick(species, []));
    }, [species]);

    useEffect(() => {
        (revealed ? replay : input).current?.focus({ preventScroll: true });
    }, [revealed, current]);

    function answer(correct: boolean) {
        if (!current || revealed) return;

        const nextStreak = correct ? streak + 1 : 0;

        setResult(correct);
        setStreak(nextStreak);
        setHistory([{ species: current, correct }, ...history].slice(0, 12));

        if (nextStreak > best) {
            setBest(nextStreak);
            localStorage.setItem(BEST_STREAK_KEY, String(nextStreak));
        }
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        if (current && guess.trim() !== '') answer(normalize(guess) === normalize(current.name));
    }

    function next() {
        setCurrent(
            pick(
                species,
                history.map((round) => round.species.id),
            ),
        );
        setGuess('');
        setResult(null);
        setHint(false);
    }

    return (
        <AppLayout title="Who's that Pokémon?">
            <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
                <section className="overflow-hidden rounded-2xl border-4 border-ink shadow-cartoon">
                    <div className="relative grid aspect-[16/10] place-items-center bg-[repeating-conic-gradient(var(--color-poke-blue)_0deg_10deg,#5a6ae0_10deg_20deg)]">
                        <span className="absolute top-4 left-4 -rotate-6 font-display text-4xl leading-none tracking-wide text-poke-yellow [text-shadow:3px_3px_0_#1A1A2E] sm:text-5xl">
                            Who's that
                            <br />
                            Pokémon?
                        </span>

                        {current && (
                            <img
                                key={current.id}
                                src={artworkUrl(current.id)}
                                alt={revealed ? current.name : 'Mystery pokemon'}
                                draggable={false}
                                className={`w-3/5 max-w-80 drop-shadow-[0_0_6px_white] transition duration-700 select-none ${
                                    revealed ? 'scale-110' : 'brightness-0'
                                }`}
                            />
                        )}

                        {revealed && current && (
                            <span
                                className={`absolute right-4 bottom-4 rotate-3 rounded-xl border-4 border-ink px-4 py-2 font-display text-3xl tracking-wide shadow-cartoon ${
                                    result ? 'bg-poke-green' : 'bg-poke-red text-white'
                                }`}
                            >
                                {result ? "That's right!" : 'Too bad…'}
                            </span>
                        )}
                    </div>

                    <div className="border-t-4 border-ink bg-white p-5">
                        {revealed && current ? (
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <p className="text-xl">
                                    It's{' '}
                                    <Link
                                        href={`/pokedex/${current.id}`}
                                        className="font-bold text-poke-blue hover:underline"
                                    >
                                        {current.name}
                                    </Link>{' '}
                                    <span className="opacity-60">{dexNumber(current.id)}</span>
                                    {!result && guess !== '' && (
                                        <span className="opacity-60"> — you said “{guess}”</span>
                                    )}
                                </p>
                                <button
                                    ref={replay}
                                    type="button"
                                    onClick={next}
                                    className="cursor-pointer rounded-xl border-4 border-ink bg-poke-yellow px-5 py-2 font-semibold shadow-cartoon transition hover:-translate-y-0.5"
                                >
                                    Play again ↻
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={submit} className="flex flex-wrap gap-3">
                                <input
                                    ref={input}
                                    value={guess}
                                    onChange={(event) => setGuess(event.target.value)}
                                    placeholder="Name this pokemon…"
                                    autoComplete="off"
                                    spellCheck={false}
                                    className={`${inputClass} min-w-0 grow text-lg`}
                                />
                                <button
                                    type="submit"
                                    className="cursor-pointer rounded-xl border-4 border-ink bg-poke-green px-5 py-2 font-semibold shadow-cartoon transition hover:-translate-y-0.5"
                                >
                                    Guess!
                                </button>
                                <div className="flex w-full items-center justify-between gap-3 text-sm">
                                    {hint && current ? (
                                        <span className="font-mono text-lg tracking-[0.3em]">{mask(current.name)}</span>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => setHint(true)}
                                            className="cursor-pointer font-semibold text-poke-blue hover:underline"
                                        >
                                            Need a hint?
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => answer(false)}
                                        className="cursor-pointer font-semibold text-poke-red hover:underline"
                                    >
                                        I give up
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </section>

                <aside className="flex flex-col gap-6">
                    <div className="grid grid-cols-3 gap-3 text-center">
                        <Stat label="Streak" value={streak} />
                        <Stat label="Best" value={best} />
                        <Stat label="Score" value={`${score}/${history.length}`} />
                    </div>

                    <div className="rounded-2xl border-4 border-ink bg-white p-4 shadow-cartoon">
                        <h2 className="mb-3 font-display text-2xl tracking-wide">Last rounds</h2>
                        {history.length === 0 ? (
                            <p className="italic opacity-60">Nothing yet. Make a guess!</p>
                        ) : (
                            <ul className="grid grid-cols-4 gap-2">
                                {history.map((round, index) => (
                                    <li key={history.length - index}>
                                        <Link
                                            href={`/pokedex/${round.species.id}`}
                                            title={round.species.name}
                                            className={`block rounded-xl border-4 ${
                                                round.correct
                                                    ? 'border-poke-green bg-poke-green/20'
                                                    : 'border-poke-red bg-poke-red/20'
                                            }`}
                                        >
                                            <img src={spriteUrl(round.species.id)} alt={round.species.name} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </aside>
            </div>
        </AppLayout>
    );
}

function Stat({ label, value }: { label: string; value: number | string }) {
    return (
        <div className="rounded-2xl border-4 border-ink bg-white p-3 shadow-cartoon">
            <div className="text-sm font-semibold opacity-60">{label}</div>
            <div className="font-display text-3xl">{value}</div>
        </div>
    );
}

function pick(species: Pokedex[], recent: number[]): Pokedex {
    const candidates = species.filter((entry) => !recent.includes(entry.id));
    const pool = candidates.length > 0 ? candidates : species;

    return pool[Math.floor(Math.random() * pool.length)];
}

// Accents, case, spaces and symbols are ignored: "melofee" matches "Mélofée", "nidoran" matches "Nidoran♀".
function normalize(name: string): string {
    return name
        .toLowerCase()
        .replaceAll('œ', 'oe')
        .normalize('NFD')
        .replace(/[^a-z0-9]/g, '');
}

function mask(name: string): string {
    return name.charAt(0) + name.slice(1).replace(/\p{L}/gu, '_');
}
