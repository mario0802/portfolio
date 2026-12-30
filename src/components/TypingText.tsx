import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks";

const PHRASES = [
    "console.log('Hello World')",
    "while(true) { learn() }",
    "git commit -m 'fix bugs'",
    "npm run build",
];

const TYPE_MS = 80;
const DELETE_MS = 40;
const HOLD_MS = 1200;

interface TypingState {
    phrase: number;
    length: number;
    deleting: boolean;
}

const nextState = ({ phrase, length, deleting }: TypingState): TypingState => {
    const full = PHRASES[phrase];
    if (!deleting) {
        return length < full.length ? { phrase, length: length + 1, deleting } : { phrase, length, deleting: true };
    }
    return length > 0
        ? { phrase, length: length - 1, deleting }
        : { phrase: (phrase + 1) % PHRASES.length, length: 0, deleting: false };
};

/** Decorative terminal line that types and erases a few dev one-liners. */
export const TypingText = () => {
    const reducedMotion = usePrefersReducedMotion();
    const [state, setState] = useState<TypingState>({ phrase: 0, length: 0, deleting: false });

    useEffect(() => {
        if (reducedMotion) return;
        const isHolding = !state.deleting && state.length === PHRASES[state.phrase].length;
        const delay = isHolding ? HOLD_MS : state.deleting ? DELETE_MS : TYPE_MS;
        const timeout = setTimeout(() => setState(nextState), delay);
        return () => clearTimeout(timeout);
    }, [state, reducedMotion]);

    const text = reducedMotion ? PHRASES[0] : PHRASES[state.phrase].slice(0, state.length);

    return (
        <p aria-hidden className="font-mono text-sm text-zinc-300 md:text-base">
            <span className="text-red-500">$ </span>
            {text}
            <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-zinc-300 motion-safe:animate-blink" />
        </p>
    );
};
