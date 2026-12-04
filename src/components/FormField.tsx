
import type { InputHTMLAttributes } from 'react';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helpText?: string;
}

export function FormField({
  id,
  label,
  error,
  helpText,
  ...inputProps
}: FormFieldProps) {
  const inputId = id ?? inputProps.name;

  const errorId = `${inputId}-error`;
  const helpId = `${inputId}-help`;

  return (
    <div className="form-field">
      <label className="form-label" htmlFor={inputId}>
        {label}
      </label>

      <input
        {...inputProps}
        id={inputId}
        className={`form-input ${inputProps.className ?? ''}`.trim()}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [helpText ? helpId : null, error ? errorId : null]
            .filter(Boolean)
            .join(' ') || undefined
        }
      />

      {helpText && (
        <small id={helpId} className="form-help">
          {helpText}
        </small>
      )}

      {error && (
        <small id={errorId} className="form-error">
          {error}
        </small>
      )}
    </div>
  );
}
