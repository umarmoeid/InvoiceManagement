import React from "react";

interface FileUploadProps {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function FileUpload({ onChange }: FileUploadProps) {
  return (
    <input
      type="file"
      accept=".pdf,.doc,.docx,.png,.jpg"
      onChange={onChange}
      className="w-full p-3 border border-gray-300 rounded-xl"
    />
  );
}
