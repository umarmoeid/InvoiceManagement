import React from "react";
import Input from "../components/Input";

export default function InvoiceForm() {
  return (
    <div className="w-full min-h-screen bg-white flex justify-center items-start py-10">
      <div className="w-full max-w-[1500px] px-[50px] py-10 space-y-8 box-border bg-white shadow-lg rounded-lg">
        <h3 className="text-2xl font-semibold text-black">Invoice Submission</h3>

        <Input
          label="First/Last Name or Company"
          placeholder="Enter your name or company"
        />

        <Input label="Amount" placeholder="Enter the amount" type="number" />

        <Input label="Month" placeholder="Select month" type="text" />

        <Input label="Currency" placeholder="Enter currency (e.g., USD)" />

        <div className="flex flex-col gap-2">
          <label className="text-black text-sm font-medium">
            Upload Your Invoice
          </label>
          <input
            type="file"
            className="
              w-full
              h-[50px]
              px-4
              border
              border-black
              rounded-[10px]
              bg-transparent
              text-base
              text-black
              file:bg-blue-600
              file:text-white
              hover:border-blue-600
              focus:border-blue-600
              transition-colors
              duration-150
            "
          />
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="w-[300px] h-[60px] bg-blue-600 text-white rounded-[10px] text-lg hover:bg-blue-700 transition-all"
          >
            Submit Invoice
          </button>
        </div>
      </div>
    </div>
  );
}
