import React, { useEffect, useState } from "react";
import { formatBRL, parseBRL } from "../lib/money";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  value: number;
  onValueChange: (value: number) => void;
  label?: string;
};

export default function CurrencyBRLInput({
  value,
  onValueChange,
  label = "Valor de compra",
  id,
  className = "",
  placeholder = "R$ 0,00",
  ...rest
}: Props) {
  const [display, setDisplay] = useState<string>(formatBRL(value || 0));
  const [dirty, setDirty] = useState<boolean>(false);
  const _id = id || `cbrl-${Math.random().toString(36).slice(2)}`;

  useEffect(() => setDisplay(formatBRL(value || 0)), [value]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setDirty(true);
    const next = parseBRL(e.target.value);
    setDisplay(formatBRL(next));
    onValueChange(next);
  }

  const showValue = dirty || value > 0;
  const inputValue = showValue ? display : "";
  const hasValue = showValue && inputValue !== "";

  return (
    <div className="relative">
      <input
        {...rest}
        id={_id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        className={`input-base peer ${className}`}
        value={inputValue}
        onChange={handleChange}
        placeholder={placeholder}
      />
      <label
        htmlFor={_id}
        className={[
          "pointer-events-none absolute left-3 z-10 bg-white px-1 transition-all",
          "top-2 text-base text-brand-blue",
          hasValue ? "opacity-100 top-0 -translate-y-1/2 text-xs" : "opacity-0",
          "peer-focus:opacity-100 peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs",
        ].join(" ")}
      >
        {label}
      </label>
    </div>
  );
}
