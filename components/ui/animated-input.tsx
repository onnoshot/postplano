"use client";

import { forwardRef, useState } from "react";
import { motion } from "framer-motion";

interface AnimatedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  wrapperClassName?: string;
}

export const AnimatedInput = forwardRef<HTMLInputElement, AnimatedInputProps>(
  ({ className = "", wrapperClassName = "", ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
      <div className={`relative ${wrapperClassName}`}>
        <input
          ref={ref}
          onFocus={(e) => {
            setIsFocused(true);
            if (props.onFocus) props.onFocus(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            if (props.onBlur) props.onBlur(e);
          }}
          className={`w-full bg-transparent outline-none pb-2 border-b-2 border-muted transition-colors focus:border-transparent ${className}`}
          {...props}
        />
        {/* Animated blue underline scaling from center */}
        <motion.div
          initial={false}
          animate={{ scaleX: isFocused ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute bottom-0 left-0 w-full h-[2px] bg-primary origin-center pointer-events-none"
        />
      </div>
    );
  }
);
AnimatedInput.displayName = "AnimatedInput";
