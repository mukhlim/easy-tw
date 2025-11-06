import * as React from "react";
import { useState } from "react";
import { observer } from "mobx-react-lite";
import { format, parse } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { layoutStore } from "@/store/layout-store";
import { appStore } from "@/store/app-store";

export const DatePicker = observer(() => {
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [inputVal, setInputVal] = useState(
    format(appStore.selectedDate, "dd/MM/yyyy")
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputVal(val);

    const parsed = parse(val, "dd/MM/yyyy", new Date());
    if (!isNaN(parsed.getTime())) {
      appStore.setDate(parsed);
    }
  };

  return (
    <div
      className="flex items-center rounded-full overflow-hidden transition-colors"
      style={{
        // ❌ Hapus background/border default bawaan editor-surface
        background: "transparent",
      }}
    >
      {/* 📝 Input Date */}
      <input
        type="text"
        value={
          isEditing
            ? inputVal
            : format(appStore.selectedDate, "dd MMMM yyyy")
        }
        onChange={handleInputChange}
        onFocus={() => setIsEditing(true)}
        onBlur={() => {
          setIsEditing(false);
          setInputVal(format(appStore.selectedDate, "dd/MM/yyyy"));
        }}
        placeholder={format(new Date(), "MMMM yyyy")}
        className="flex-1 bg-transparent px-3 py-2 text-sm text-center focus:outline-none"
        style={{
          color: "var(--editor-fg)",
        }}
      />

      {/* 📅 Calendar Button */}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            className="px-3 py-2 hover:bg-[var(--editor-border)]/40 rounded-r-full transition-colors"
            style={{
              color: "var(--editor-fg)",
              borderLeft: "1px solid var(--editor-border)", // pemisah visual halus
            }}
          >
            📅
          </button>
        </PopoverTrigger>

        {/* 📆 Calendar Popover */}
        <PopoverContent
          className="p-0 rounded-xl shadow-xl w-[300px] max-w-[90vw] h-[360px] flex"
          sideOffset={8}
          style={{
            background: layoutStore.getCalendarColors().bg,
            color: layoutStore.getCalendarColors().fg,
            border: "1px solid var(--editor-border)", // ✅ hanya 1 border
          }}
        >
          <div className="flex flex-col w-full h-full p-2">
            <Calendar
              mode="single"
              selected={appStore.selectedDate}
              onSelect={(val) => {
                if (val) {
                  appStore.setDate(val);
                  setInputVal(format(val, "dd/MM/yyyy"));
                }
                setOpen(false);
              }}
              className="flex-1 w-full h-full rounded-lg"
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
});
