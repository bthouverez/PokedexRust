import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

const colors = {
    green: 'bg-poke-green',
    yellow: 'bg-poke-yellow',
    red: 'bg-poke-red text-white',
    blue: 'bg-poke-blue text-white',
    white: 'bg-white',
};

type Color = keyof typeof colors;

const button =
    'inline-block cursor-pointer rounded-xl border-4 border-ink px-5 py-2 font-semibold shadow-cartoon transition hover:-translate-y-0.5 disabled:opacity-50';

export function ButtonLink({ href, color = 'white', children }: { href: string; color?: Color; children: ReactNode }) {
    return (
        <Link href={href} className={`${button} ${colors[color]}`}>
            {children}
        </Link>
    );
}

export function DeleteButton({
    href,
    name,
    children = 'Delete',
}: {
    href: string;
    name: string;
    children?: ReactNode;
}) {
    return (
        <Link
            href={href}
            method="delete"
            as="button"
            onBefore={() => confirm(`Delete ${name}?`)}
            className={`${button} ${colors.red}`}
        >
            {children}
        </Link>
    );
}

export function SubmitButton({
    color = 'green',
    processing,
    children,
}: {
    color?: Color;
    processing: boolean;
    children: ReactNode;
}) {
    return (
        <button type="submit" disabled={processing} className={`${button} ${colors[color]} py-3`}>
            {children}
        </button>
    );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <div className={`rounded-2xl border-4 border-ink bg-white p-6 shadow-cartoon ${className}`}>{children}</div>;
}

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
    return (
        <label className="flex flex-col gap-1">
            <span className="font-semibold">{label}</span>
            {children}
            {error && <span className="text-sm font-medium text-poke-red">{error}</span>}
        </label>
    );
}

export const inputClass = 'rounded-xl border-4 border-ink bg-white px-3 py-2 outline-none focus:bg-poke-yellow/20';
