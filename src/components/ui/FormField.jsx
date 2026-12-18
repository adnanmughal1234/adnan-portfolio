import React from "react";

/** Labeled input/textarea with inline error message. */
const FormField = ({ field, value, error, onChange }) => {
  const { name, label, type, placeholder, rows, autoComplete } = field;
  const errorId = `${name}-error`;
  const shared = {
    id: name,
    name,
    value,
    onChange,
    placeholder,
    autoComplete,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    className: `w-full rounded-lg border bg-navy-950 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition-colors duration-200 focus:border-brand-400 ${
      error ? "border-red-500" : "border-white/10"
    }`,
  };

  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="mb-2 font-medium text-white">
        {label}
      </label>
      {type === "textarea" ? <textarea rows={rows} {...shared} /> : <input type={type} {...shared} />}
      {error && (
        <span id={errorId} role="alert" className="mt-1 text-sm text-red-400">
          {error}
        </span>
      )}
    </div>
  );
};

export default FormField;
