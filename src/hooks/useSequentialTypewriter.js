import { useState, useEffect } from 'react';

export function useSequentialTypewriter(steps, startDelay = 180) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [state, setState] = useState(() => ({
    stepIndex: reducedMotion ? steps.length - 1 : 0,
    charCount: reducedMotion ? steps[steps.length - 1].text.length : 0,
    started: reducedMotion,
    done: reducedMotion,
    showCursor: false,
  }));

  useEffect(() => {
    if (reducedMotion) return undefined;

    const startTimer = setTimeout(() => {
      setState((prev) => ({ ...prev, started: true, showCursor: true }));
    }, startDelay);

    return () => clearTimeout(startTimer);
  }, [reducedMotion, startDelay]);

  useEffect(() => {
    if (!state.started || state.done) return undefined;

    const currentStep = steps[state.stepIndex];
    const isStepComplete = state.charCount >= currentStep.text.length;

    if (!isStepComplete) {
      const lastChar = currentStep.text[state.charCount - 1];
      // Pausa humana natural após vírgula ou ponto final
      const punctuationPause =
        lastChar === ',' || lastChar === '.' ? 180 : 0;

      const timer = setTimeout(() => {
        setState((prev) => ({ ...prev, charCount: prev.charCount + 1 }));
      }, currentStep.speed + punctuationPause);

      return () => clearTimeout(timer);
    }

    // Se ainda há próximo texto, aguarda pauseAfter e avança o cursor
    if (state.stepIndex < steps.length - 1) {
      const nextTimer = setTimeout(() => {
        setState((prev) => ({
          ...prev,
          stepIndex: prev.stepIndex + 1,
          charCount: 0,
        }));
      }, currentStep.pauseAfter ?? 180);

      return () => clearTimeout(nextTimer);
    }

    // Último texto concluído: pisca o cursor brevemente e esconde
    const finishTimer = setTimeout(() => {
      setState((prev) => ({ ...prev, done: true, showCursor: false }));
    }, currentStep.pauseAfter ?? 1100);

    return () => clearTimeout(finishTimer);
  }, [state.started, state.done, state.stepIndex, state.charCount, steps]);

  return steps.map((step, idx) => {
    if (idx < state.stepIndex) {
      return { typed: step.text, ghost: '', hasCursor: false };
    }
    if (idx === state.stepIndex) {
      return {
        typed: step.text.slice(0, state.charCount),
        ghost: step.text.slice(state.charCount),
        hasCursor: state.showCursor,
      };
    }
    return { typed: '', ghost: step.text, hasCursor: false };
  });
}
