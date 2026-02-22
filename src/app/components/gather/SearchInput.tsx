import { InputHTMLAttributes, forwardRef } from 'react';
import { Search } from 'lucide-react';

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  fullWidth?: boolean;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ fullWidth = false, className = '', ...props }, ref) => {
    return (
      <div
        style={{
          position: 'relative',
          width: fullWidth ? '100%' : 'auto',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            color: 'var(--color-neutral-40)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Search size={18} />
        </div>
        <input
          ref={ref}
          type="text"
          className={className}
          style={{
            width: '100%',
            height: '40px',
            padding: '10px 16px 10px 44px',
            fontSize: '16px',
            lineHeight: '1.5',
            color: 'var(--color-neutral-60)',
            backgroundColor: 'var(--card-background)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-6)',
            outline: 'none',
            transition: 'all 0.2s ease',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-primary)';
            e.currentTarget.style.boxShadow = '0 0 0 3px var(--color-purple-10)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-color)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          {...props}
        />
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';
