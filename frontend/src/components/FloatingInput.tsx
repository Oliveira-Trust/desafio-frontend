import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label: string };

const FloatingInput = React.forwardRef<HTMLInputElement, Props>(
  ({ label, id, className = "", placeholder, ...rest }, ref) => {
    const _id = id || `fi-${Math.random().toString(36).slice(2)}`;
    return (
      <div className="floating">
        <input
          id={_id}
          ref={ref}
          className={["input-base", className].join(" ")}
          placeholder={placeholder || label}
          {...rest}
        />
        <label htmlFor={_id} className="floating-label">{label}</label>
      </div>
    );
  }
);
FloatingInput.displayName = "FloatingInput";
export default FloatingInput;
