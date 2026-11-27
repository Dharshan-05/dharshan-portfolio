import React from 'react';

interface TextInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  description?: string;
  placeholder?: string;
  className?: string;
  mono?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  value,
  onChange,
  description,
  placeholder,
  className = '',
  mono = false,
}) => (
  <div className={`space-y-1.5 ${className}`}>
    <div className="flex items-center justify-between">
      <label className="text-xs font-mono text-silver-subtle uppercase tracking-wider font-semibold">
        {label}
      </label>
      {description && (
        <span className="text-[10px] font-mono text-silver-dim">{description}</span>
      )}
    </div>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-3.5 py-2.5 rounded-lg bg-black-surface border border-silver-dim/20 text-silver-specular text-xs ${
        mono ? 'font-mono' : 'font-sans'
      } placeholder:text-silver-dim/40 focus:border-crimson-laser focus:outline-none focus:ring-1 focus:ring-crimson-laser transition-all`}
    />
  </div>
);

interface TextAreaInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  description?: string;
  placeholder?: string;
  rows?: number;
  className?: string;
  mono?: boolean;
}

export const TextAreaInput: React.FC<TextAreaInputProps> = ({
  label,
  value,
  onChange,
  description,
  placeholder,
  rows = 4,
  className = '',
  mono = false,
}) => (
  <div className={`space-y-1.5 ${className}`}>
    <div className="flex items-center justify-between">
      <label className="text-xs font-mono text-silver-subtle uppercase tracking-wider font-semibold">
        {label}
      </label>
      {description && (
        <span className="text-[10px] font-mono text-silver-dim">{description}</span>
      )}
    </div>
    <textarea
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-3.5 py-2.5 rounded-lg bg-black-surface border border-silver-dim/20 text-silver-specular text-xs leading-relaxed ${
        mono ? 'font-mono' : 'font-sans'
      } placeholder:text-silver-dim/40 focus:border-crimson-laser focus:outline-none focus:ring-1 focus:ring-crimson-laser transition-all resize-y`}
    />
  </div>
);

interface SelectInputProps {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (val: string) => void;
  description?: string;
  className?: string;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  label,
  value,
  options,
  onChange,
  description,
  className = '',
}) => (
  <div className={`space-y-1.5 ${className}`}>
    <div className="flex items-center justify-between">
      <label className="text-xs font-mono text-silver-subtle uppercase tracking-wider font-semibold">
        {label}
      </label>
      {description && (
        <span className="text-[10px] font-mono text-silver-dim">{description}</span>
      )}
    </div>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3.5 py-2.5 rounded-lg bg-black-surface border border-silver-dim/20 text-silver-specular text-xs font-mono focus:border-crimson-laser focus:outline-none focus:ring-1 focus:ring-crimson-laser transition-all"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="bg-black-deep text-silver-bright">
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

interface ToggleInputProps {
  label: string;
  checked: boolean;
  onChange: (val: boolean) => void;
  description?: string;
}

export const ToggleInput: React.FC<ToggleInputProps> = ({
  label,
  checked,
  onChange,
  description,
}) => (
  <div className="flex items-center justify-between p-3 rounded-lg border border-silver-dim/15 bg-black-surface/50">
    <div>
      <div className="text-xs font-mono text-silver-bright font-semibold uppercase">{label}</div>
      {description && <div className="text-[10px] font-mono text-silver-dim">{description}</div>}
    </div>
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border border-silver-dim/20 transition-colors duration-200 ease-in-out focus:outline-none ${
        checked ? 'bg-crimson-dark border-crimson-laser' : 'bg-black-deep'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-silver-specular shadow transform ring-0 transition duration-200 ease-in-out ${
          checked ? 'translate-x-4 bg-crimson-laser' : 'translate-x-0 bg-silver-muted'
        }`}
      />
    </button>
  </div>
);
