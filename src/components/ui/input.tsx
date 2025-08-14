
import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  mask?: 'time';
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, mask, ...props }, ref) => {
    
    const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.value === null || e.target.value === undefined) {
          e.target.value = '';
          if (props.onChange) {
            props.onChange(e);
          }
          return;
      }
      
      let value = e.target.value.replace(/\D/g, ''); // Remove all non-digits
      if (value.length > 4) {
        value = value.substring(0, 4);
      }

      if (value.length > 2) {
        value = value.substring(0, 2) + ':' + value.substring(2);
      }
      
      e.target.value = value;
      if (props.onChange) {
        props.onChange(e);
      }
    };

    const handleChange = mask === 'time' ? handleTimeChange : props.onChange;
    
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        ref={ref}
        {...props}
        onChange={handleChange}
        value={props.value ?? ''}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
