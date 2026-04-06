import React from "react";
import Button from "./Button";
import Image from "next/image";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

interface Column {
  key: string;
  label: string;
  width?: string;
  align?: "left" | "center" | "right";
  render?: (value: any, row: any) => React.ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
  emptyMessage?: string;
  emptySubMessage?: string;
  emptyActionText?: string;
  onEmptyAction?: () => void;
  className?: string;
  loading?: boolean;
}

export default function Table({
  columns,
  data,
  emptyMessage = "No data available",
  emptySubMessage,
  emptyActionText,
  onEmptyAction,
  className = "",
  loading = false
}: TableProps) {
  if(loading){
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2">
        <AiOutlineLoading3Quarters size={20} className="animate-spin"/>
        <span className="text-sm text-gray-500">Loading...</span>
      </div>
    );
  }
  if (data.length === 0) {
    return (
      <div
        className={`text-center py-12 w-full flex flex-col items-center gap-1 ${className}`}
      >
        <Image
          src="https://cdn-du.testingsystem.xyz/asset/icons/empty_data.svg"
          alt={"empty data"}
          width={40}
          height={41}
          className="w-10 h-10 object-cover mb-3"
        />
        <div className="text-[#5E5E5E] font-bold text-lg ">{emptyMessage}</div>
        {emptySubMessage && (
          <div className="text-[#919191] text-sm">{emptySubMessage}</div>
        )}
        {emptyActionText && onEmptyAction && (
          <Button onClick={onEmptyAction} variant="solid-blue" className="px-4">
            {emptyActionText}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full">
        <thead>
          <tr style={{ background: 'linear-gradient(90deg, #0095E6 6.47%, #00A6FF 100%)' }}>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`px-4 py-3 text-white text-sm ${
                  column.align === "center"
                    ? "text-center"
                    : column.align === "right"
                    ? "text-right"
                    : "text-left"
                }`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              className="md:bg-white bg-[#F5F5F5] hover:bg-[#EBEBEB] transition-colors border-b border-[#EBEBEB]"
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`px-4 py-3 text-[#0D0D0D] text-sm ${
                    column.align === "center"
                      ? "text-center"
                      : column.align === "right"
                      ? "text-right"
                      : "text-left"
                  }`}
                >
                  {column.render
                    ? column.render(row[column.key], row)
                    : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
