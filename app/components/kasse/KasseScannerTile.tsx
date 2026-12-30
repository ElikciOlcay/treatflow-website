'use client';

import { useEffect, useState } from 'react';
import { Barcode, Check, Search } from 'lucide-react';
import { formatEuro, useInView, usePrefersReducedMotion } from '@/app/components/motion';

const PRODUCT = { name: 'Pflegeserum 30 ml', price: 39 };
/** Beispielnummer mit gültiger Prüfziffer, kein echtes Produkt */
const EAN = '4012345678901';

/** Bereit → scannen → Menge 1 → scannen → Menge 2 */
const PHASES = [
    { scanning: false, quantity: 0, duration: 1000 },
    { scanning: true, quantity: 0, duration: 800 },
    { scanning: false, quantity: 1, duration: 1800 },
    { scanning: true, quantity: 1, duration: 800 },
    { scanning: false, quantity: 2, duration: 3000 },
];

const L_CODES = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
const PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];

const invert = (bits: string) => bits.replace(/[01]/g, (bit) => (bit === '0' ? '1' : '0'));
const mirror = (bits: string) => bits.split('').reverse().join('');

/** Strichmuster einer EAN-13 (95 Module) */
function ean13Modules(ean: string): string {
    const digits = ean.split('').map(Number);
    const left = digits
        .slice(1, 7)
        .map((digit, i) => (PARITY[digits[0]][i] === 'L' ? L_CODES[digit] : mirror(invert(L_CODES[digit]))));
    const right = digits.slice(7).map((digit) => invert(L_CODES[digit]));
    return `101${left.join('')}01010${right.join('')}101`;
}

const BARS = ean13Modules(EAN)
    .split('')
    .flatMap((bit, x) => (bit === '1' ? [x] : []));

/** Breite Funktionskachel: Produkt scannen, es liegt im Warenkorb; nochmal scannen erhöht die Menge. */
export default function KasseScannerTile({ className = '' }: { className?: string }) {
    const reduced = usePrefersReducedMotion();
    const { ref, inView } = useInView<HTMLElement>({ threshold: 0.35, once: false });
    const [index, setIndex] = useState(0);
    const phase = reduced ? PHASES[PHASES.length - 1] : PHASES[index];

    useEffect(() => {
        if (!inView || reduced) return;
        const timer = window.setTimeout(() => setIndex((i) => (i + 1) % PHASES.length), PHASES[index].duration);
        return () => window.clearTimeout(timer);
    }, [index, inView, reduced]);

    return (
        <article
            ref={ref}
            className={`grid items-center gap-6 rounded-3xl border border-gray-200/80 bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_60px_-36px_rgba(79,70,229,0.55)] lg:grid-cols-2 lg:gap-10 lg:p-8 ${className}`}
        >
            <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Barcode className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">Produkte per Barcode scannen</h3>
                <p className="mt-1.5 leading-relaxed text-gray-600">
                    Pflegeprodukt scannen, und es liegt mit Preis und Steuersatz im Warenkorb. Noch einmal scannen erhöht die Menge.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-gray-600">
                    {[
                        'Mit Barcode-Scannern, die wie eine Tastatur arbeiten (USB oder Bluetooth)',
                        'Suche nach Name, Marke, Artikelnummer oder EAN',
                        'Mit Bestandsführung kommt nicht mehr in den Warenkorb, als auf Lager ist',
                    ].map((text) => (
                        <li key={text} className="flex gap-2">
                            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                            {text}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="grid gap-3 rounded-2xl bg-gray-50 p-4 sm:grid-cols-[10rem_1fr] sm:items-center" aria-hidden="true">
                {/* Produktetikett mit Scanlinie */}
                <div className="relative mx-auto w-40 rounded-xl border border-gray-200 bg-white px-3 pb-2 pt-3 sm:mx-0 sm:w-full">
                    <svg viewBox="0 0 95 40" className="block w-full text-gray-900" shapeRendering="crispEdges">
                        {BARS.map((x) => (
                            <rect key={x} x={x} y={0} width={1} height={40} fill="currentColor" />
                        ))}
                    </svg>
                    <p className="mt-1 text-center font-mono text-[10px] tracking-wider text-gray-500">{EAN}</p>
                    <span
                        className={`absolute inset-x-1 top-8 h-0.5 rounded-full bg-red-500 shadow-[0_0_10px_2px_rgba(239,68,68,0.55)] transition-opacity duration-200 ${
                            phase.scanning ? 'opacity-100' : 'opacity-0'
                        }`}
                    />
                </div>

                {/* Warenkorb */}
                <div className="rounded-xl border border-gray-100 bg-white text-sm">
                    <p className="flex items-center gap-2 border-b border-gray-100 px-3 py-2 text-xs text-gray-400">
                        <Search className="h-3.5 w-3.5" />
                        Name, Artikelnummer oder EAN
                    </p>
                    <div className="flex h-14 items-center px-3">
                        {phase.quantity > 0 ? (
                            <p className="tf-ui-line-in flex w-full items-center justify-between gap-2">
                                <span className="min-w-0 truncate font-medium text-gray-900">{PRODUCT.name}</span>
                                <span
                                    key={phase.quantity}
                                    className="tf-ui-pop flex-shrink-0 rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold tabular-nums text-indigo-700"
                                >
                                    {phase.quantity} ×
                                </span>
                            </p>
                        ) : (
                            <p className="w-full text-center text-xs text-gray-400">Bereit zum Scannen</p>
                        )}
                    </div>
                    <p className="flex items-baseline justify-between border-t border-dashed border-gray-200 px-3 py-2">
                        <span className="text-xs text-gray-500">Gesamt</span>
                        <span className="text-lg font-bold tabular-nums text-gray-900">{formatEuro(PRODUCT.price * phase.quantity)}</span>
                    </p>
                </div>
            </div>
        </article>
    );
}
