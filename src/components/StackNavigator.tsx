import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

type StackEntry = {
  id: string;
  pathname: string;
};

type TransitionState = {
  mode: 'idle' | 'push' | 'pop' | 'replace';
  phase: 'start' | 'active';
};

type StackNavigatorProps = {
  renderRoute: (pathname: string) => ReactNode;
};

const TRANSITION_MS = 350;

export const StackNavigator = ({ renderRoute }: StackNavigatorProps) => {
  const location = useLocation();
  const navigationType = useNavigationType();

  const [stack, setStack] = useState<StackEntry[]>([
    { id: location.key || location.pathname, pathname: location.pathname },
  ]);
  const [transition, setTransition] = useState<TransitionState>({
    mode: 'idle',
    phase: 'active',
  });

  const prevPathRef = useRef(location.pathname);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const nextPath = location.pathname;
    if (nextPath === prevPathRef.current) {
      return;
    }
    prevPathRef.current = nextPath;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const nextEntry: StackEntry = {
      id: `${location.key || nextPath}-${Date.now()}`,
      pathname: nextPath,
    };

    if (navigationType === 'REPLACE') {
      setStack((prev) => {
        const previousTop = prev[prev.length - 1];
        return previousTop ? [previousTop, nextEntry] : [nextEntry];
      });
      setTransition({ mode: 'replace', phase: 'start' });

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          setTransition({ mode: 'replace', phase: 'active' });
        });
      });

      timerRef.current = window.setTimeout(() => {
        setStack([nextEntry]);
        setTransition({ mode: 'idle', phase: 'active' });
      }, TRANSITION_MS);
      return;
    }

    if (navigationType === 'POP') {
      setStack((prev) => {
        if (prev.length >= 2) {
          return prev;
        }
        return [nextEntry, ...prev];
      });
      setTransition({ mode: 'pop', phase: 'start' });

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          setTransition({ mode: 'pop', phase: 'active' });
        });
      });

      timerRef.current = window.setTimeout(() => {
        setStack((prev) => {
          if (prev.length <= 1) {
            return [nextEntry];
          }
          let idx = -1;
          for (let i = prev.length - 1; i >= 0; i -= 1) {
            if (prev[i].pathname === nextPath) {
              idx = i;
              break;
            }
          }
          if (idx >= 0) {
            return prev.slice(0, idx + 1);
          }
          return [nextEntry];
        });
        setTransition({ mode: 'idle', phase: 'active' });
      }, TRANSITION_MS);
      return;
    }

    // PUSH
    setStack((prev) => [...prev, nextEntry]);
    setTransition({ mode: 'push', phase: 'start' });

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        setTransition({ mode: 'push', phase: 'active' });
      });
    });

    timerRef.current = window.setTimeout(() => {
      setTransition({ mode: 'idle', phase: 'active' });
    }, TRANSITION_MS);
  }, [location.key, location.pathname, navigationType]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const topIndex = stack.length - 1;

  return (
    <div className="relative flex-1 overflow-hidden">
      {stack.map((entry, index) => {
        const isTop = index === topIndex;
        const isUnder = index === topIndex - 1;

        if (!isTop && !isUnder) {
          return (
            <div key={entry.id} className="hidden" aria-hidden="true">
              {renderRoute(entry.pathname)}
            </div>
          );
        }

        let transform = 'translateX(0%)';
        let scrimOpacity = 0;
        let showEdgeShadow = false;
        let transitionEnabled = false;

        if (transition.mode === 'push' || transition.mode === 'replace') {
          transitionEnabled = transition.phase === 'active';
          if (isTop) {
            transform = transition.phase === 'start' ? 'translateX(100%)' : 'translateX(0%)';
            showEdgeShadow = true;
          } else if (isUnder) {
            transform = transition.phase === 'start' ? 'translateX(0%)' : 'translateX(-28%)';
            scrimOpacity = transition.phase === 'start' ? 0 : 0.14;
          }
        } else if (transition.mode === 'pop') {
          transitionEnabled = transition.phase === 'active';
          if (isTop) {
            transform = transition.phase === 'start' ? 'translateX(0%)' : 'translateX(100%)';
            showEdgeShadow = true;
          } else if (isUnder) {
            transform = transition.phase === 'start' ? 'translateX(-28%)' : 'translateX(0%)';
            scrimOpacity = transition.phase === 'start' ? 0.14 : 0;
          }
        } else {
          if (isUnder) {
            transform = 'translateX(-28%)';
            scrimOpacity = 0.14;
          }
        }

        const isHiddenUnder = transition.mode === 'idle' && isUnder;

        return (
          <div
            key={entry.id}
            aria-hidden={!isTop}
            className={`absolute inset-0 flex flex-col bg-[#C5E1FA] ${
              isHiddenUnder ? 'pointer-events-none invisible' : ''
            } ${transition.mode !== 'idle' ? 'pointer-events-none' : ''}`}
            style={{
              zIndex: index + 1,
              transform,
              transition: transitionEnabled
                ? 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none',
              boxShadow: showEdgeShadow ? '-10px 0 28px rgba(13, 39, 66, 0.18)' : 'none',
            }}
          >
            {renderRoute(entry.pathname)}
            {isUnder ? (
              <div
                className="pointer-events-none absolute inset-0 bg-[#0D2742]"
                style={{
                  opacity: scrimOpacity,
                  transition: transitionEnabled
                    ? 'opacity 350ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
                }}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
