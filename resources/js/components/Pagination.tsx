import { Link } from '@inertiajs/react';

import type { Paginator } from '../types/models';

interface Props {
    paginator: Paginator<unknown>;
    path: string;
}

export default function Pagination({ paginator, path }: Props) {
    if (paginator.last_page <= 1) {
        return null;
    }

    return (
        <nav className="flex flex-wrap items-center justify-center gap-2">
            {paginator.links.map((link, index) => {
                const label = link.label.replace('&laquo;', '«').replace('&raquo;', '»');
                const base = 'min-w-10 rounded-xl border-4 border-ink px-3 py-1 text-center font-semibold';

                if (link.url === null || link.page === undefined) {
                    return (
                        <span key={index} className={`${base} border-transparent opacity-50`}>
                            {label}
                        </span>
                    );
                }

                return (
                    <Link
                        key={index}
                        href={`${path}?page=${link.page}`}
                        preserveScroll
                        className={`${base} shadow-cartoon transition hover:-translate-y-0.5 ${
                            link.active ? 'bg-poke-red text-white' : 'bg-white'
                        }`}
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}
