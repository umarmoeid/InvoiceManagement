import React from "react";

interface SelectProps {
  options: string[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
}

export default function Select({ options, value, onChange, className }: SelectProps) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`w-full p-4 border border-gray-300 rounded-xl text-lg ${className}`}
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}
