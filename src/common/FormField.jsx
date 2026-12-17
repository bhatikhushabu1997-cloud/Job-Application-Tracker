
import React from "react";

export default function FormField({
    label,
    name,
    value,
    onChange,
    type = "text",
    placeholder = "",
    required = false,
    options,
    rows
}) {
    const fieldClass =
        "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:ring-indigo-900";

    return (
        <div className="w-full">
            <label
                htmlFor={name}
                className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
                {label}
                {required ? " *" : ""}
            </label>

            {options ? (
                <select
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={fieldClass}
                    required={required}
                >
                    <option value="">Select {label}</option>

                    {options.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            ) : rows ? (
                <textarea
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    rows={rows}
                    placeholder={placeholder}
                    className={`${fieldClass} resize-y`}
                />
            ) : (
                <input
                    id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={fieldClass}
                    required={required}
                />
            )}
        </div>
    );
}
