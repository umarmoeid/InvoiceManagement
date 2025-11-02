import React from "react";

interface ButtonProps {
  text: string;
  icon?: string;
  onClick?: () => void;
  bgColor?: string;
}

export default function Button({ text, icon, onClick, bgColor = "bg-blue-600" }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-[306px] h-[60px] rounded-2xl ${bgColor} text-white font-semibold text-lg`}
    >
      {icon && (
        <div className="w-[60px] h-full flex items-center justify-center">
          <img
            src={icon}
            alt=""
            className="w-[50px] h-[50px] object-contain"
          />
        </div>
      )}
      <span className="flex-1 text-center">{text}</span>
    </button>
  );
}
