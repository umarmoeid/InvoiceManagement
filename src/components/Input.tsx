import React from "react";

interface InputProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  className?: string;
}

export default function Input({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  className = "",
}: InputProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-black text-sm font-medium">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`
          w-full
          h-[40px]
          px-4
          border
          border-black
          rounded-[10px]
          bg-transparent
          text-base
          text-black                 /* typed text always black */
          placeholder:text-gray-500   /* placeholder is gray */
          focus:outline-none
          focus:border-blue-600       /* blue border on focus */
          hover:border-blue-600       /* blue border on hover */
          transition-colors
          duration-150
          ${className}
        `}
      />
    </div>
  );
}
