import { useEffect, useId, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";

interface FormFieldProps {
  label: string;
  name: string;
  type?: "text" | "email" | "textarea";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  errorText: string;
  required?: boolean;
  autoComplete?: string;
}

/**
 * Accessible form control following Modern Web Guidance (`validate-input-after-interaction`
 * and `required-field-feedback`): places hints above inputs, defers validation feedback
 * until after interaction via `:user-invalid` (with JS fallback if unsupported),
 * and keeps `aria-invalid` + `aria-describedby` synced cleanly.
 */
export function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  hint,
  errorText,
  required = true,
  autoComplete,
}: FormFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const controlRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const [isInvalidAfterInteract, setIsInvalidAfterInteract] = useState(false);
  const [fallbackState, setFallbackState] = useState<"" | "user-invalid-fallback" | "user-valid-fallback">("");

  useEffect(() => {
    const el = controlRef.current;
    if (!el) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const syncState = (interacted: boolean) => {
      if (supportsUserInvalid) {
        setIsInvalidAfterInteract(el.matches(":user-invalid"));
      } else if (interacted) {
        const valid = el.validity.valid;
        setIsInvalidAfterInteract(!valid);
        setFallbackState(valid ? "user-valid-fallback" : "user-invalid-fallback");
      }
    };

    const onBlur = () => syncState(true);
    const onInput = () => {
      if (isInvalidAfterInteract || el.getAttribute("aria-invalid") === "true") {
        syncState(true);
      }
    };
    const onInvalid = () => syncState(true);

    el.addEventListener("blur", onBlur);
    el.addEventListener("input", onInput);
    el.addEventListener("invalid", onInvalid);
    return () => {
      el.removeEventListener("blur", onBlur);
      el.removeEventListener("input", onInput);
      el.removeEventListener("invalid", onInvalid);
    };
  }, [isInvalidAfterInteract]);

  const describedBy = [hint ? hintId : null, isInvalidAfterInteract ? errorId : null]
    .filter(Boolean)
    .join(" ") || undefined;

  const commonClass = `modern-field-control ${fallbackState} w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 transition-colors`;

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-white/90">
        {label}{" "}
        {required && (
          <span aria-hidden="true" className="text-violet-400">
            *
          </span>
        )}
      </label>

      {hint && (
        <span id={hintId} className="block text-xs text-white/50">
          {hint}
        </span>
      )}

      {type === "textarea" ? (
        <textarea
          ref={controlRef as React.RefObject<HTMLTextAreaElement>}
          id={id}
          name={name}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={isInvalidAfterInteract}
          aria-describedby={describedBy}
          rows={5}
          className={`${commonClass} min-h-[140px] resize-y`}
        />
      ) : (
        <input
          ref={controlRef as React.RefObject<HTMLInputElement>}
          id={id}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={isInvalidAfterInteract}
          aria-describedby={describedBy}
          className={`${commonClass} h-12`}
        />
      )}

      <div id={errorId} className="field-error-msg">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{errorText}</span>
      </div>
    </div>
  );
}
