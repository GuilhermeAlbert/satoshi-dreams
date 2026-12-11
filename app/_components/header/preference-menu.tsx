"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "@/ui/components/icon";
import type { IconName } from "@/types";

type PreferenceOption<Value extends string> = {
  value: Value;
  label: string;
  icon?: IconName;
  lang?: string;
};

type PreferenceMenuProps<Value extends string> = {
  label: string;
  value: Value;
  options: readonly PreferenceOption<Value>[];
  onChange: (value: Value) => void;
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
};

export function PreferenceMenu<Value extends string>({
  label, value, options, onChange, children, className = "", wrapperClassName = "",
}: PreferenceMenuProps<Value>) {
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedIndex = Math.max(0, options.findIndex(option => option.value === value));

  useEffect(() => {
    if (!open) return;
    listboxRef.current?.focus();
    function dismissOutside(event: Event) {
      if (event.target instanceof Node && !wrapperRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function show(index = selectedIndex) {
    setActiveIndex(index);
    setOpen(true);
  }

  function select(index: number) {
    onChange(options[index].value);
    close();
  }

  function handleTriggerKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      show(event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : selectedIndex);
    }
  }

  function handleListboxKey(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex(index => (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
        break;
      case "Home":
      case "End":
        event.preventDefault();
        setActiveIndex(event.key === "Home" ? 0 : options.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        select(activeIndex);
        break;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        close();
        break;
      case "Tab":
        close();
        break;
      default:
        if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
          const index = options.findIndex(option => option.label.toLocaleLowerCase().startsWith(event.key.toLocaleLowerCase()));
          if (index >= 0) {
            event.preventDefault();
            setActiveIndex(index);
          }
        }
    }
  }

  return (
    <div className={`preference-menu relative shrink-0 ${wrapperClassName}`} ref={wrapperRef}>
      <button
        aria-controls={open ? `${id}-options` : undefined}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`${label}: ${options[selectedIndex].label}`}
        className={`header-control ${className}`}
        onClick={() => open ? close() : show()}
        onKeyDown={handleTriggerKey}
        ref={triggerRef}
        type="button"
      >
        {children}
      </button>
      {open && (
        <div className="preference-popover">
          <p className="px-3 pb-2 pt-1 text-[10px] font-extrabold uppercase tracking-[.14em] text-muted" id={`${id}-label`}>
            {label}
          </p>
          <div
            aria-activedescendant={`${id}-option-${activeIndex}`}
            aria-labelledby={`${id}-label`}
            className="preference-listbox outline-none"
            id={`${id}-options`}
            onKeyDown={handleListboxKey}
            ref={listboxRef}
            role="listbox"
            tabIndex={-1}
          >
            {options.map((option, index) => (
              <button
                aria-selected={value === option.value}
                className={`preference-option ${activeIndex === index ? "is-active" : ""}`}
                id={`${id}-option-${index}`}
                key={option.value}
                lang={option.lang}
                onClick={() => select(index)}
                onPointerDown={event => event.preventDefault()}
                onPointerMove={() => setActiveIndex(index)}
                role="option"
                tabIndex={-1}
                type="button"
              >
                {option.icon && <Icon className="shrink-0 text-muted" name={option.icon} size={17} />}
                <span className="flex-1">{option.label}</span>
                {value === option.value && <Icon className="shrink-0 text-forest" name="check" size={16} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
