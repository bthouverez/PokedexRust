import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import AppLayout from '../layouts/AppLayout';
import { dexNumber, type Pokedex, spriteUrl } from '../types/models';

interface Props {
    species: Pokedex[];
}

interface Card {
    key: number;
    species: Pokedex;
}

interface Best {
    moves: number;
    seconds: number;
}

const LEVELS = {
    easy: { label: 'Easy', pairs: 6, columns: 'grid-cols-3 sm:grid-cols-4' },
    medium: { label: 'Medium', pairs: 10, columns: 'grid-cols-4 sm:grid-cols-5' },
    hard: { label: 'Hard', pairs: 15, columns: 'grid-cols-5 sm:grid-cols-6' },
} as const;

type Level = keyof typeof LEVELS;

const BEST_KEY = 'memory.best';
const MISMATCH_DELAY = 900;

export default function Memory({ species }: Props) {
    const [level, setLevel] = useState<Level>('easy');
    const [deck, setDeck] = useState<Card[]>([]);
    const [flipped, setFlipped] = useState<number[]>([]);
    const [matched, setMatched] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [best, setBest] = useState<Partial<Record<Level, Best>>>({});
    const [newRecord, setNewRecord] = useState(false);

    const pairs = LEVELS[level].pairs;
    const won = deck.length > 0 && matched.length === pairs;
    const running = moves > 0 && !won;
    const record = best[level];

    useEffect(() => {
        try {
            setBest(JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}'));
        } catch {
            setBest({});
        }
    }, []);

    useEffect(() => start(level), [species]);

    useEffect(() => {
        if (!running) return;

        const timer = setInterval(() => setSeconds((current) => current + 1), 1000);

        return () => clearInterval(timer);
    }, [running]);

    useEffect(() => {
        if (flipped.length !== 2) return;

        const [first, second] = flipped.map((index) => deck[index].species.id);

        if (first === second) {
            setMatched((current) => [...current, first]);
            setFlipped([]);
            return;
        }

        const timeout = setTimeout(() => setFlipped([]), MISMATCH_DELAY);

        return () => clearTimeout(timeout);
    }, [flipped, deck]);

    useEffect(() => {
        if (!won || (record && (record.moves < moves || (record.moves === moves && record.seconds <= seconds)))) return;

        const next = { ...best, [level]: { moves, seconds } };
        setBest(next);
        setNewRecord(true);
        localStorage.setItem(BEST_KEY, JSON.stringify(next));
    }, [won]);

    function start(next: Level) {
        const chosen = shuffle(species).slice(0, LEVELS[next].pairs);

        setLevel(next);
        setDeck(shuffle([...chosen, ...chosen]).map((entry, key) => ({ key, species: entry })));
        setFlipped([]);
        setMatched([]);
        setMoves(0);
        setSeconds(0);
        setNewRecord(false);
    }

    function flip(index: number) {
        if (flipped.length === 2 || flipped.includes(index) || matched.includes(deck[index].species.id)) return;

        if (flipped.length === 1) setMoves((current) => current + 1);
        setFlipped([...flipped, index]);
    }

    return (
        <AppLayout title="Memory">
            <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
                <section className="rounded-2xl border-4 border-ink bg-poke-blue p-4 shadow-cartoon sm:p-6">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        {(Object.keys(LEVELS) as Level[]).map((key) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => start(key)}
                                className={`cursor-pointer rounded-xl border-4 border-ink px-4 py-1.5 font-semibold shadow-cartoon transition hover:-translate-y-0.5 ${
                                    key === level ? 'bg-poke-yellow' : 'bg-white'
                                }`}
                            >
                                {LEVELS[key].label}
                                <span className="ml-1 opacity-60">· {LEVELS[key].pairs * 2}</span>
                            </button>
                        ))}
                        <button
                            type="button"
                            onClick={() => start(level)}
                            className="ml-auto cursor-pointer rounded-xl border-4 border-ink bg-poke-green px-4 py-1.5 font-semibold shadow-cartoon transition hover:-translate-y-0.5"
                        >
                            New game ↻
                        </button>
                    </div>

                    <div className="relative">
                        <ul className={`grid gap-2 sm:gap-3 ${LEVELS[level].columns}`}>
                            {deck.map((card, index) => {
                                const found = matched.includes(card.species.id);
                                const visible = found || flipped.includes(index);

                                return (
                                    <li key={card.key} className="perspective-[800px]">
                                        <button
                                            type="button"
                                            onClick={() => flip(index)}
                                            disabled={found}
                                            aria-label={visible ? card.species.name : 'Hidden card'}
                                            className={`relative block aspect-square w-full transition duration-500 transform-3d ${
                                                visible ? 'rotate-y-180' : 'cursor-pointer hover:-translate-y-0.5'
                                            }`}
                                        >
                                            <span className="absolute inset-0 grid place-items-center rounded-xl border-4 border-ink bg-poke-red shadow-cartoon backface-hidden">
                                                <CardBack />
                                            </span>
                                            <span
                                                className={`absolute inset-0 grid rotate-y-180 place-items-center rounded-xl border-4 border-ink shadow-cartoon backface-hidden ${
                                                    found ? 'bg-poke-green' : 'bg-white'
                                                }`}
                                            >
                                                <img
                                                    src={spriteUrl(card.species.id)}
                                                    alt=""
                                                    draggable={false}
                                                    className={`w-full select-none [image-rendering:pixelated] ${found ? 'animate-pop' : ''}`}
                                                />
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>

                        {won && (
                            <div className="absolute inset-0 grid place-items-center">
                                <div className="animate-pop rounded-2xl border-4 border-ink bg-poke-yellow p-6 text-center shadow-cartoon">
                                    <p className="font-display text-5xl tracking-wide">You win!</p>
                                    <p className="mt-2 text-lg">
                                        {moves} moves in {formatTime(seconds)}
                                    </p>
                                    {newRecord && <p className="font-semibold text-poke-red">New record!</p>}
                                    <button
                                        type="button"
                                        onClick={() => start(level)}
                                        className="mt-4 cursor-pointer rounded-xl border-4 border-ink bg-poke-green px-5 py-2 font-semibold shadow-cartoon transition hover:-translate-y-0.5"
                                    >
                                        Play again ↻
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                <aside className="flex flex-col gap-6">
                    <div className="grid grid-cols-3 gap-3 text-center">
                        <Stat label="Moves" value={moves} />
                        <Stat label="Time" value={formatTime(seconds)} />
                        <Stat label="Pairs" value={`${matched.length}/${pairs}`} />
                    </div>

                    <div className="rounded-2xl border-4 border-ink bg-white p-4 shadow-cartoon">
                        <h2 className="font-display text-2xl tracking-wide">Best · {LEVELS[level].label}</h2>
                        {record ? (
                            <p className="text-lg">
                                {record.moves} moves in {formatTime(record.seconds)}
                            </p>
                        ) : (
                            <p className="italic opacity-60">No record yet.</p>
                        )}
                    </div>

                    <div className="rounded-2xl border-4 border-ink bg-white p-4 shadow-cartoon">
                        <h2 className="mb-3 font-display text-2xl tracking-wide">Pairs found</h2>
                        {matched.length === 0 ? (
                            <p className="italic opacity-60">Flip two cards to find a pair!</p>
                        ) : (
                            <ul className="grid grid-cols-4 gap-2">
                                {matched.map((id) => {
                                    const entry = species.find((candidate) => candidate.id === id);

                                    return (
                                        <li key={id}>
                                            <Link
                                                href={`/pokedex/${id}`}
                                                title={entry ? `${entry.name} ${dexNumber(id)}` : dexNumber(id)}
                                                className="block rounded-xl border-4 border-poke-green bg-poke-green/20"
                                            >
                                                <img src={spriteUrl(id)} alt={entry?.name ?? dexNumber(id)} />
                                            </Link>
                                        </li>
                                    );
                                })}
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

function CardBack() {
    return (
        <span className="relative block size-1/2 overflow-hidden rounded-full border-4 border-ink bg-white">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-poke-red" />
            <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-ink" />
            <span className="absolute top-1/2 left-1/2 size-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-ink bg-white" />
        </span>
    );
}

function shuffle<T>(items: T[]): T[] {
    const copy = [...items];

    for (let index = copy.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [copy[index], copy[other]] = [copy[other], copy[index]];
    }

    return copy;
}

function formatTime(seconds: number): string {
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
