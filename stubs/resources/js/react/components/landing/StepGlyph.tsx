// A reply's step as a shape and a colour, so colour is never the only sign. 16 px unless the
// caller's class says otherwise (size-8).
import { cn } from '@/lib/utils';
import type { State } from './content';

const tone: Record<State, string> = {
    done: 'stroke-done',
    failed: 'stroke-failed',
    tool: 'stroke-tool',
};

export function StepGlyph({
    state,
    className,
}: {
    state: State;
    className?: string;
}) {
    return (
        <svg
            className={cn(
                'size-4 shrink-0 fill-none stroke-[1.5]',
                tone[state],
                className,
            )}
            viewBox="0 0 16 16"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <circle cx="8" cy="8" r="7" />
            {state === 'done' ? (
                <path d="m5 8.2 2.1 2.1L11 6.2" />
            ) : state === 'failed' ? (
                <path d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" />
            ) : (
                // a tool: a small spark
                <path d="M8 4.8v6.4M4.8 8h6.4" />
            )}
        </svg>
    );
}
