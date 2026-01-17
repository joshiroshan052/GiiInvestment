"use client";

import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";

const DataTable = ({ columns, data = [], onEdit, onDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const safeArray = Array.isArray(data) ? data : [];

  const totalPages = Math.ceil(data.length / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = safeArray.slice(startIndex, endIndex);

  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToPrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [data.length, pageSize, totalPages, currentPage]);

  if (data.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-white">
        <div className="flex flex-col items-center justify-center py-16 text-center px-4">
          <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 p-4 mb-4 ">
            <svg
              className="h-8 w-8 text-blue-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            No data found
          </h3>
          <p className="text-sm text-gray-500">
            Get started by creating your first item
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-50 hover:to-gray-100 border-b-2 border-gray-200">
                <TableHead className="font-bold text-gray-800 text-xs uppercase tracking-wider w-20 py-4">
                  S.N.
                </TableHead>
                {columns.map((column) => (
                  <TableHead
                    key={column.key}
                    className="font-bold text-gray-800 text-xs uppercase tracking-wider py-4"
                  >
                    {column.label}
                  </TableHead>
                ))}
                <TableHead className="font-bold text-gray-800 text-xs uppercase tracking-wider text-right py-4">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.map((row, index) => (
                <TableRow
                  key={row.id || index}
                  className="hover:bg-gray-100 transition-all duration-200 border-b border-gray-100 group"
                >
                  <TableCell className="py-4 font-semibold text-gray-700">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-slate-500 text-sm font-bold transition-all">
                      {startIndex + index + 1}.
                    </span>
                  </TableCell>
                  {columns.map((column) => (
                    <TableCell key={column.key} className="py-4 text-gray-700">
                      {column.render ? column.render(row) : row[column.key]}
                    </TableCell>
                  ))}
                  <TableCell className="text-right py-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 hover:bg-blue-100 hover:text-blue-700 rounded-lg transition-all duration-200"
                        >
                          <MoreHorizontal className="h-5 w-5" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-44 rounded-lg"
                      >
                        <DropdownMenuLabel className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                          Actions
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => onEdit && onEdit(row)}
                          className="cursor-pointer hover:bg-blue-50 focus:bg-blue-50 rounded-md"
                        >
                          <Pencil className="mr-2 h-4 w-4 text-blue-600" />
                          <span className="font-medium">Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onDelete && onDelete(row.id || row)}
                          className="cursor-pointer text-red-600 focus:text-red-700 hover:bg-red-50 focus:bg-red-50 rounded-md"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          <span className="font-medium">Delete</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 bg-white rounded-lg py-4 border border-gray-200">
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium text-gray-700">Rows per page:</p>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="h-9 w-16 font-semibold hover:bg-blue-50 hover:border-blue-300 rounded-lg transition-all"
              >
                {pageSize}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="rounded-lg">
              {[5, 10, 20, 50].map((size) => (
                <DropdownMenuItem
                  key={size}
                  onClick={() => {
                    setPageSize(size);
                    setCurrentPage(1);
                  }}
                  className="cursor-pointer font-medium hover:bg-blue-50 focus:bg-blue-50 rounded-md"
                >
                  {size}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-6">
          <p className="text-sm font-medium text-gray-700">
            <span className="font-bold text-blue-600">
              {data.length > 0 ? startIndex + 1 : 0}
            </span>
            <span className="mx-1">-</span>
            <span className="font-bold text-blue-600">
              {Math.min(endIndex, data.length)}
            </span>
            <span className="mx-1 text-gray-500">of</span>
            <span className="font-bold text-gray-900">{data.length}</span>
          </p>

          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              onClick={goToFirstPage}
              disabled={currentPage === 1}
              className="h-9 w-9 rounded-lg hover:bg-blue-50 hover:border-blue-300 disabled:opacity-40 transition-all"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className="h-9 w-9 rounded-lg hover:bg-blue-50 hover:border-blue-300 disabled:opacity-40 transition-all"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="h-9 w-9 rounded-lg hover:bg-blue-50 hover:border-blue-300 disabled:opacity-40 transition-all"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={goToLastPage}
              disabled={currentPage === totalPages}
              className="h-9 w-9 rounded-lg hover:bg-blue-50 hover:border-blue-300 disabled:opacity-40 transition-all"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
