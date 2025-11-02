import React from "react";

interface TextAreaProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  className?: string;
}

export default function TextArea({ placeholder, value, onChange, className }: TextAreaProps) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full p-4 border border-gray-300 rounded-xl text-lg min-h-[150px] ${className}`}
    />
  );
}
