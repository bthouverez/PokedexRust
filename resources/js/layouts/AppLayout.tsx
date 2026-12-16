import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

interface Props {
    title: string;
    children: ReactNode;
}

export default function AppLayout({ title, children }: Props) {
    const { toast } = usePage().flash;

    return (
        <div className="flex min-h-screen flex-col bg-poke-yellow bg-dots font-sans text-ink antialiased">
            <Head title={title} />

            <header className="border-b-4 border-ink bg-poke-red shadow-[0_6px_0_0_#1A1A2E]">
                <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
                    <Link href="/pokemons" className="group flex items-center gap-3">
                        <Pokeball />
                        <span className="font-display text-3xl tracking-wider text-white [text-shadow:2px_2px_0_#1A1A2E]">
                            Pokédex
                        </span>
                    </Link>

                    <ul className="flex flex-wrap items-center justify-end gap-3">
                        <NavLink href="/pokedex">Pokédex</NavLink>
                        <NavLink href="/pokemons">Pokemons</NavLink>
                        <NavLink href="/trainers">Trainers</NavLink>
                        <NavLink href="/whos-that-pokemon">Quiz</NavLink>
                        <NavLink href="/catch-them-all">Catch 'em all</NavLink>
                        <NavLink href="/memory">Memory</NavLink>
                    </ul>
                </nav>
            </header>

            <main className="mx-auto w-full max-w-6xl grow px-4 py-10">
                {typeof toast === 'string' && (
                    <div
                        role="status"
                        className="mb-6 rounded-2xl border-4 border-ink bg-poke-green px-5 py-3 font-semibold shadow-cartoon"
                    >
                        {toast}
                    </div>
                )}

                <h1 className="mb-8 font-display text-5xl tracking-wide text-ink">{title}</h1>

                {children}
            </main>

            <footer className="border-t-4 border-ink bg-poke-blue py-4 text-center font-semibold text-white">
                Gotta catch 'em all !
            </footer>
        </div>
    );
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
    const { url } = usePage();
    const active = url.startsWith(href);

    return (
        <li>
            <Link
                href={href}
                className={`rounded-xl border-4 border-ink px-4 py-1.5 font-semibold shadow-cartoon transition hover:-translate-y-0.5 ${
                    active ? 'bg-poke-yellow' : 'bg-white'
                }`}
            >
                {children}
            </Link>
        </li>
    );
}

function Pokeball() {
    return (
        <span className="relative block size-10 overflow-hidden rounded-full border-4 border-ink bg-white transition-transform duration-300 group-hover:rotate-[360deg]">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-poke-red" />
            <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-ink" />
            <span className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-white" />
        </span>
    );
}
