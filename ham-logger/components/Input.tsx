import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

// forwardRef lets parent components get a direct reference to the input element
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-mil-200 text-sm font-medium">{label}</label>
        <input
          ref={ref}
          className={`
            bg-mil-900 border rounded px-3 py-2 text-mil-100 text-sm
            placeholder-mil-600 outline-none transition-colors
            focus:border-mil-400 focus:ring-1 focus:ring-mil-400
            ${error ? "border-red-600" : "border-mil-700"}
            ${className}
          `}
          {...props}
        />
        {hint && !error && <p className="text-mil-500 text-xs">{hint}</p>}
        {error && <p className="text-red-500 text-xs">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
