"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"

export function CopyCommandButton({ value }: { value: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const copied = status === "copied"
  const feedback = copied ? "Copied!" : "Could not copy command"

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleCopy = async () => {
    let success = true
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const textarea = document.createElement("textarea")
      textarea.value = value
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      try {
        textarea.select()
        success = document.execCommand("copy")
      } catch {
        success = false
      } finally {
        textarea.remove()
      }
    }
    setStatus(success ? "copied" : "failed")
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus("idle"), 2000)
  }

  return (
    <>
      <span role="status" className="sr-only">
        {status === "idle" ? "" : feedback}
      </span>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="outline"
              size="icon-xs"
              onClick={handleCopy}
              aria-label="Copy command"
              className={
                "cursor-pointer " +
                (copied ? "border-primary/60 bg-primary/10 text-primary" : "")
              }
            >
              <div className="relative flex size-3.5 items-center justify-center">
                <Check
                  className={`absolute size-3.5 transition-all duration-200 ease-out ${
                    copied
                      ? "blur-0 scale-100 opacity-100"
                      : "scale-50 opacity-0 blur-sm"
                  }`}
                />
                <Copy
                  className={`absolute size-3.5 transition-all duration-200 ease-out ${
                    copied
                      ? "scale-50 opacity-0 blur-sm"
                      : "blur-0 scale-100 opacity-100"
                  }`}
                />
              </div>
            </Button>
          }
        />
        <TooltipContent side="top">
          {status === "idle" ? "Copy command" : feedback}
        </TooltipContent>
      </Tooltip>
    </>
  )
}
