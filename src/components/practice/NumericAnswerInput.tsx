import React, { useEffect, useState } from 'react';
import type { PracticeAnswer } from '../../data/types';
import { formatNumber, parseNumericInput } from '../../lib/rng';
import styles from './NumericAnswerInput.module.css';

export function checkNumericAnswer(raw: string, answer: PracticeAnswer): boolean {
  const parsed = parseNumericInput(raw);
  if (parsed === null) return false;
  const tol = typeof answer.tolerance === 'number' ? answer.tolerance : 0.01;
  if (Array.isArray(answer.values) && answer.values.length > 0) {
    return answer.values.some((v) => Math.abs(parsed - v) <= tol);
  }
  if (typeof answer.value === 'number') {
    return Math.abs(parsed - answer.value) <= tol;
  }
  return false;
}

export function formatExpectedAnswer(answer: PracticeAnswer): string {
  const unitSuffix = answer.unit ? ` ${answer.unit}` : '';
  if (Array.isArray(answer.values) && answer.values.length > 0) {
    return `${answer.values.map((v) => formatNumber(v)).join(' or ')}${unitSuffix}`;
  }
  if (typeof answer.value === 'number') {
    return `${formatNumber(answer.value)}${unitSuffix}`;
  }
  return '';
}

export interface NumericAnswerInputProps {
  answer: PracticeAnswer;
  value?: string;
  onChange?: (raw: string) => void;
  onSubmit?: (result: { raw: string; parsed: number; isCorrect: boolean }) => void;
  showSubmitButton?: boolean;
  submitLabel?: string;
  hideFeedback?: boolean;
  externalSubmitted?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

export const NumericAnswerInput: React.FC<NumericAnswerInputProps> = ({
  answer,
  value,
  onChange,
  onSubmit,
  showSubmitButton = true,
  submitLabel = 'Check Answer',
  hideFeedback = false,
  externalSubmitted,
  disabled = false,
  placeholder = 'e.g. 0.375 or 3/8',
}) => {
  const [internalVal, setInternalVal] = useState('');
  const [internalSubmitted, setInternalSubmitted] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);

  const rawValue = value !== undefined ? value : internalVal;
  const isSubmitted = externalSubmitted ?? internalSubmitted;

  useEffect(() => {
    if (value === undefined) {
      setInternalVal('');
      setInternalSubmitted(false);
    }
    setParseError(null);
  }, [answer, value]);

  const handleInputChange = (next: string) => {
    if (value === undefined) {
      setInternalVal(next);
      setInternalSubmitted(false);
    }
    setParseError(null);
    onChange?.(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseNumericInput(rawValue);
    if (parsed === null) {
      setParseError('Enter a valid decimal or fraction (e.g. 3/8).');
      return;
    }
    const isCorrect = checkNumericAnswer(rawValue, answer);
    if (externalSubmitted === undefined) {
      setInternalSubmitted(true);
    }
    onSubmit?.({ raw: rawValue.trim(), parsed, isCorrect });
  };

  const isCorrect = isSubmitted && checkNumericAnswer(rawValue, answer);
  const inputClass = [
    styles.input,
    !hideFeedback && isSubmitted
      ? isCorrect
        ? styles.inputCorrect
        : styles.inputWrong
      : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <form className={styles.wrapper} onSubmit={handleSubmit}>
      <div className={styles.inputRow}>
        <input
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={rawValue}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-label="Numeric answer"
        />
        {answer.unit && <span className={styles.unit}>{answer.unit}</span>}
        {showSubmitButton && (
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={disabled || rawValue.trim().length === 0}
          >
            {submitLabel}
          </button>
        )}
      </div>

      {parseError && <div className={styles.errorMsg}>{parseError}</div>}

      {!hideFeedback && isSubmitted && (
        <div
          className={`${styles.feedback} ${
            isCorrect ? styles.feedbackCorrect : styles.feedbackWrong
          } step-reveal`}
        >
          {isCorrect ? (
            <span>✓ Correct!</span>
          ) : (
            <span>
              ✗ Incorrect — Expected: {formatExpectedAnswer(answer)}
            </span>
          )}
        </div>
      )}
    </form>
  );
};

export default NumericAnswerInput;
