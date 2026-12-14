import { useId, useRef, useState } from "react";

export default function ContactChoice({
  label,
  placeholder,
  options,
  name,
  testId,
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const menuId = useId();
  const toggle = useRef(null);
  const list = useRef(null);

  function focusOption(index) {
    requestAnimationFrame(() => list.current?.children[index]?.focus());
  }

  function choose(option) {
    setValue(option);
    setOpen(false);
    toggle.current.focus();
  }

  function onKeyDown(event) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      toggle.current.focus();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const index =
        open && list.current
          ? Array.from(list.current.children).indexOf(document.activeElement)
          : -1;
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setOpen(true);
      focusOption(
        index < 0
          ? direction > 0
            ? 0
            : options.length - 1
          : (index + direction + options.length) % options.length,
      );
    }
  }

  return (
    <div
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <span
        className="f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
        id={`${menuId}-label`}
      >
        {label}
      </span>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        ref={toggle}
        role="combobox"
        aria-labelledby={`${menuId}-label`}
        aria-controls={menuId}
        aria-expanded={open}
        data-testid={testId}
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between whitespace-nowrap border-b border-[var(--line)] py-3 text-sm shadow-sm focus:border-[var(--gold)] focus:outline-none ${value ? "text-[var(--cream)]" : "text-[#8d9ab3]"}`}
      >
        <span className="line-clamp-1">{value || placeholder}</span>
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 opacity-50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div
          ref={list}
          id={menuId}
          role="listbox"
          aria-labelledby={`${menuId}-label`}
          className="absolute left-0 right-0 top-full z-20 mt-1 max-h-64 overflow-auto rounded-md border border-[var(--line)] bg-popover p-1 text-popover-foreground shadow-md"
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={value === option}
              onClick={() => choose(option)}
              className="block w-full rounded-sm px-3 py-2 text-left text-sm hover:bg-accent focus:bg-accent focus:outline-none"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
