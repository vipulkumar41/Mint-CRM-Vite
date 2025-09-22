"use client"

import * as React from "react"

import { useMediaQuery } from "@/hooks/use-media-query"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type Option = {
  value: string
  label: string
}
interface ComboBoxResponsiveProps {
  placeholder?: string
  options: Option[]
  value?: Option | null
  onChange?: (value: Option | null) => void
  buttonClassName?: string
}

import { ChevronDown } from "lucide-react"

export function ComboBoxResponsive({
  placeholder = "Select",
  options,
  value,
  onChange,
  buttonClassName = "w-full justify-between", // ✅ full width by default
}: ComboBoxResponsiveProps) {
  const [open, setOpen] = React.useState(false)
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const [selected, setSelected] = React.useState<Option | null>(value || null)

  React.useEffect(() => {
    setSelected(value || null)
  }, [value])

  const handleSelect = (option: Option | null) => {
    setSelected(option)
    onChange?.(option)
    setOpen(false)
  }

  const buttonText = selected ? selected.label : placeholder

  const ButtonContent = (
    <span className="flex w-full items-center justify-between">
      <span className={!selected ? "text-gray-400" : ""}>{buttonText}</span>
      <ChevronDown
        className={`h-4 w-4 transition-transform duration-200 ${
          open ? "rotate-180" : "rotate-0"
        }`}
      />
    </span>
  )

  if (isDesktop) {
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className={buttonClassName}>
            {ButtonContent}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[400px] p-0" align="start">
          <OptionList options={options} onSelect={handleSelect} />
        </PopoverContent>
      </Popover>
    )
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline" className={buttonClassName}>
          {ButtonContent}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mt-4 border-t">
          <OptionList options={options} onSelect={handleSelect} />
        </div>
      </DrawerContent>
    </Drawer>
  )
}



function OptionList({
  options,
  onSelect,
}: {
  options: Option[]
  onSelect: (option: Option | null) => void
}) {
  return (
    <Command>
      <CommandInput placeholder="Filter..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup>
          {options.map((option) => (
            <CommandItem
              key={option.value}
              value={option.value}
              onSelect={(value) => {
                const selected = options.find((o) => o.value === value) || null
                onSelect(selected)
              }}
            >
              {option.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
