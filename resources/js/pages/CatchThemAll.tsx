import { type ChangeEvent, type FormEvent, useEffect, useMemo, useState } from 'react';

import { inputClass } from '../components/ui';
import AppLayout from '../layouts/AppLayout';
import { dexNumber, normalize, type Pokedex, spriteUrl } from '../types/models';

interface Props {
    species: Pokedex[];
}

interface Progress {
    found: number[];
    seconds: number;
    gaveUp: boolean;
}

const STORAGE_KEY = 'catch-them-all.progress';
const fresh: Progress = { found: [], seconds: 0, gaveUp: false };

export default function CatchThemAll({ species }: Props) {
    const [progress, setProgress] = useState<Progress>(fresh);
    const [guess, setGuess] = useState('');
    const [latest, setLatest] = useState<number | null>(null);
    const [message, setMessage] = useState('');

    const found = useMemo(() => new Set(progress.found), [progress.found]);
    const complete = found.size === species.length;
    const running = progress.found.length > 0 && !complete && !progress.gaveUp;

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) setProgress({ ...fresh, ...(JSON.parse(saved) as Progress) });
    }, []);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }, [progress]);

    useEffect(() => {
        if (!running) return;

        const timer = setInterval(() => setProgress((current) => ({ ...current, seconds: current.seconds + 1 })), 1000);

        return () => clearInterval(timer);
    }, [running]);

    function type(event: ChangeEvent<HTMLInputElement>) {
        const value = event.target.value;
        const match = unfound(value);

        setGuess(value);

        if (match && !isPrefixOfAnother(match)) {
            capture(match);
        } else if (match) {
            setMessage(`Press Enter to catch ${match.name}.`);
        } else if (species.some((entry) => normalize(entry.name) === normalize(value))) {
            setMessage(`${value} is already caught.`);
        }
    }

    function submit(event: FormEvent) {
        event.preventDefault();

        const match = unfound(guess);
        if (match) capture(match);
    }

    function unfound(value: string): Pokedex | undefined {
        return species.find((entry) => !found.has(entry.id) && normalize(entry.name) === normalize(value));
    }

    // "rattata" must not be caught while the player is still typing "rattatac".
    function isPrefixOfAnother(match: Pokedex): boolean {
        const name = normalize(match.name);

        return species.some((entry) => {
            const other = normalize(entry.name);

            return !found.has(entry.id) && other !== name && other.startsWith(name);
        });
    }

    function capture(match: Pokedex) {
        setProgress((current) => ({ ...current, found: [...current.found, match.id] }));
        setLatest(match.id);
        setMessage(`${match.name}, gotcha!`);
        setGuess('');
        document.getElementById(`dex-${match.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function giveUp() {
        if (confirm('Reveal every missing pokemon?')) setProgress((current) => ({ ...current, gaveUp: true }));
    }

    function restart() {
        if (!confirm('Start again from scratch?')) return;

        setProgress(fresh);
        setLatest(null);
        setMessage('');
        setGuess('');
    }

    return (
        <AppLayout title="Catch 'em all!">
            <div className="sticky top-0 z-10 -mx-4 mb-6 bg-poke-yellow/95 px-4 py-3 backdrop-blur">
                <form onSubmit={submit} className="flex flex-wrap items-center gap-3">
                    <input
                        value={guess}
                        onChange={type}
                        disabled={complete || progress.gaveUp}
                        placeholder={progress.gaveUp ? 'Game over' : 'Type a pokemon name…'}
                        autoFocus
                        autoComplete="off"
                        spellCheck={false}
                        className={`${inputClass} min-w-0 grow text-lg disabled:opacity-60`}
                    />
                    <Counter label="Caught" value={`${found.size} / ${species.length}`} />
                    <Counter label="Time" value={duration(progress.seconds)} />
                </form>

                <div className="mt-3 h-4 overflow-hidden rounded-full border-4 border-ink bg-white">
                    <div
                        className="h-full bg-poke-green transition-all duration-500"
                        style={{ width: `${(found.size / species.length) * 100}%` }}
                    />
                </div>

                <div className="mt-2 flex items-center justify-between gap-3 text-sm font-semibold">
                    <span aria-live="polite">
                        {complete
                            ? `You caught them all in ${duration(progress.seconds)}! 🏆`
                            : progress.gaveUp
                              ? `You found ${found.size} pokemon. The missing ones are in red.`
                              : message}
                    </span>
                    <span className="flex gap-4">
                        {!complete && !progress.gaveUp && (
                            <button
                                type="button"
                                onClick={giveUp}
                                className="cursor-pointer text-poke-red hover:underline"
                            >
                                I give up
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={restart}
                            className="cursor-pointer text-poke-blue hover:underline"
                        >
                            Restart
                        </button>
                    </span>
                </div>
            </div>

            <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
                {species.map((entry) => (
                    <li key={entry.id} id={`dex-${entry.id}`}>
                        <Slot
                            entry={entry}
                            state={found.has(entry.id) ? 'found' : progress.gaveUp ? 'missed' : 'hidden'}
                            latest={entry.id === latest}
                        />
                    </li>
                ))}
            </ul>
        </AppLayout>
    );
}

function Slot({ entry, state, latest }: { entry: Pokedex; state: 'found' | 'missed' | 'hidden'; latest: boolean }) {
    const colors = {
        found: latest ? 'bg-poke-yellow' : 'bg-white',
        missed: 'bg-poke-red/50',
        hidden: 'bg-white/60',
    };

    return (
        <div
            className={`flex aspect-square flex-col items-center justify-center rounded-xl border-4 border-ink p-1 text-center shadow-cartoon ${colors[state]}`}
            title={state === 'hidden' ? undefined : entry.name}
        >
            {state === 'hidden' ? (
                <span className="font-display text-2xl tracking-wide opacity-40">{dexNumber(entry.id)}</span>
            ) : (
                <>
                    <img
                        src={spriteUrl(entry.id)}
                        alt={entry.name}
                        className={`w-full max-w-20 ${latest ? 'animate-pop' : ''} ${state === 'missed' ? 'opacity-60 grayscale' : ''}`}
                    />
                    <span className="-mt-2 truncate text-xs font-semibold">{entry.name}</span>
                </>
            )}
        </div>
    );
}

function Counter({ label, value }: { label: string; value: string }) {
    return (
        <span className="rounded-xl border-4 border-ink bg-white px-3 py-1 text-center shadow-cartoon">
            <span className="block text-xs font-semibold opacity-60">{label}</span>
            <span className="font-display text-xl tracking-wide">{value}</span>
        </span>
    );
}

function duration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);

    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
}
