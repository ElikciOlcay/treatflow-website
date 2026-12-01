"use client";

import { useEffect, useId, useState } from "react";

/**
 * Weihnachtsmütze auf dem Treatflow-Logo. Sie erscheint vom 1. bis
 * 26. Dezember von selbst. Das Datum wird im Browser geprüft, weil die
 * Seiten vorab gebaut werden.
 *
 * Einsatz: Logo in ein <span className="relative inline-block"> setzen
 * und <ChristmasHat /> daneben legen.
 */

// Lage des schwarzen Quadrats in treatflow-logo.svg (viewBox 270 × 75).
const BOX = { x: 7.5, y: 12.9, size: 48, width: 270, height: 75 };
const HAT_WIDTH = BOX.size * 1.3;
const ANCHOR_X = BOX.x + BOX.size * 0.3;
const ANCHOR_Y = BOX.y + BOX.size * 0.13;

const POSITION = {
    left: `${((ANCHOR_X - 0.57 * HAT_WIDTH) / BOX.width) * 100}%`,
    top: `${((ANCHOR_Y - 0.7 * HAT_WIDTH) / BOX.height) * 100}%`,
    width: `${(HAT_WIDTH / BOX.width) * 100}%`,
};

const HAT_CSS = `
.tf-xmas-tail{transform-box:view-box;transform-origin:60px 14px;animation:tf-xmas-sway 6s ease-in-out infinite}
@keyframes tf-xmas-sway{0%,62%,100%{transform:rotate(0)}70%{transform:rotate(9deg)}78%{transform:rotate(-5deg)}86%{transform:rotate(3deg)}93%{transform:rotate(-1.5deg)}}
@media (prefers-reduced-motion:reduce){.tf-xmas-tail{animation:none}}
`;

export default function ChristmasHat() {
    const gradientId = `tf-xmas-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const now = new Date();
        setVisible(now.getMonth() === 11 && now.getDate() <= 26);
    }, []);

    if (!visible) return null;

    return (
        <svg
            viewBox="0 0 100 80"
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none absolute"
            style={{ ...POSITION, transform: "rotate(-16deg)", transformOrigin: "57% 87.5%", overflow: "visible" }}
        >
            <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#e03131" />
                    <stop offset="1" stopColor="#a61e1e" />
                </linearGradient>
            </defs>
            <style dangerouslySetInnerHTML={{ __html: HAT_CSS }} />
            <g className="tf-xmas-tail">
                <path d="M68 12C48 2 22 14 11 40l13 6c6-13 16-21 30-22z" fill="#b42323" />
                <circle cx="15" cy="45" r="9.5" fill="#fff" stroke="#d9dce1" strokeWidth="1" />
            </g>
            <path d="M27 62C26 36 41 10 61 9c18-1 27 27 28 53z" fill={`url(#${gradientId})`} />
            <path d="M71 21c5 7 8 16 9 25" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
            <rect x="19" y="56" width="77" height="17" rx="8.5" fill="#fff" stroke="#d9dce1" strokeWidth="1" />
        </svg>
    );
}
