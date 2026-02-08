import React, { forwardRef } from "react";
import type { ButtonProps } from "./Button.types";
import styles from "./Button.module.css";

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      loadingText,
      fullWidth = false,
      disabled,
      children,
      className,
      ...rest
    },
    ref, // El ref que viene de forwardRef
  ) => {
    const isDisabled = disabled || isLoading;

    const buttonClasses = [
      styles.button,
      styles[variant],
      styles[size],
      fullWidth ? styles.fullWidth : "",
      className || "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        className={buttonClasses}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={isLoading}
        {...rest}
      >
        {isLoading && (
          <span className={styles.spinner} aria-hidden="true">
            <svg className={styles.spinnerIcon} viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="42"
                strokeLinecap="round"
              />
            </svg>
          </span>
        )}

        <span className={isLoading ? styles.contentLoading : undefined}>
          {isLoading && loadingText ? loadingText : children}
        </span>
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button };
