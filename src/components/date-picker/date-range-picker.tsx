"use client"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import * as React from "react"
import { type DateRange } from "react-day-picker"

export default function DateRangePicker({
  date,
  setDate,
  className,
}: React.HTMLAttributes<HTMLDivElement>& { date: DateRange | undefined; setDate: (date: DateRange | undefined) => void; }) {
  const lastSelectRef = React.useRef(0)

  const handleSelect = React.useCallback(
    (nextDate: DateRange | undefined) => {
      const now = Date.now()
      if (now - lastSelectRef.current < 300) return
      lastSelectRef.current = now
      setDate(nextDate)
    },
    [setDate]
  )

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            className={cn(
              "w-[300px] justify-start text-black border border-[#EBEBEB] bg-[#fff] text-left font-normal hover:bg-[#EBEBEB] hover:text-black cursor-pointer",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="md:w-auto w-screen p-0 overflow-auto bg-white border-gray-200" align="start">
          <Calendar
            autoFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={handleSelect}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
