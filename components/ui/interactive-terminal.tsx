"use client";

import React, { useState, useRef, useEffect, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { useTerminal } from "@/hooks/useTerminal";

interface InteractiveTerminalProps {
  className?: string;
  onNavigate?: (section: string) => void;
}

export function InteractiveTerminal({
  className,
  onNavigate,
}: InteractiveTerminalProps) {
  const { lines, execute, commandHistory, historyIndex, setHistoryIndex } =
    useTerminal(onNavigate);
  const [currentInput, setCurrentInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      execute(currentInput);
      setCurrentInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCurrentInput("");
        } else {
          setHistoryIndex(newIndex);
          setCurrentInput(commandHistory[newIndex]);
        }
      }
    }
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border border-zinc-800 bg-[#060608] shadow-2xl",
        className
      )}
      onClick={handleTerminalClick}
    >
      <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#e11d2e] z-20" />
      <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#e11d2e] z-20" />

      {/* Terminal Header */}
      <div className="bg-[#0c0c10] px-4 py-3 flex items-center justify-between border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 bg-[#e11d2e]" />
          <div className="h-2.5 w-2.5 bg-zinc-600" />
          <div className="h-2.5 w-2.5 bg-zinc-700" />
          <span className="text-xs text-[#8b8d98] ml-3 font-mono uppercase tracking-[0.14em]">
            itiss@ruturaj-sec:~
          </span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#e11d2e]">
          LIVE SHELL
        </span>
      </div>

      {/* Terminal Output */}
      <div
        ref={terminalRef}
        className="p-5 font-mono text-sm h-80 overflow-y-auto"
      >
        {lines.map((line, index) => (
          <div
            key={index}
            className={cn(
              "mb-1.5 whitespace-pre-wrap",
              line.type === "command" && "text-[#f5f2eb] font-semibold",
              line.type === "output" && "text-[#8b8d98]",
              line.type === "error" && "text-[#ff1e2e]"
            )}
          >
            {line.content}
          </div>
        ))}

        {/* Input Line */}
        <div className="flex items-center text-[#f5f2eb] mt-2">
          <span className="text-[#e11d2e] mr-2 font-bold">❯</span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-[#f5f2eb] font-mono caret-[#e11d2e]"
            spellCheck={false}
            autoComplete="off"
            suppressHydrationWarning
          />
        </div>
      </div>
    </div>
  );
}
