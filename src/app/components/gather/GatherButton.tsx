import { ButtonHTMLAttributes, ReactNode, forwardRef, CSSProperties } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'small' | 'middle' | 'large';

export interface GatherButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  children: ReactNode;
  fullWidth?: boolean;
  style?: CSSProperties;
}

export const GatherButton = forwardRef<HTMLButtonElement, GatherButtonProps>(
  ({ variant = 'primary', size = 'middle', icon, children, fullWidth = false, disabled, className = '', style, ...props }, ref) => {
    const getVariantStyles = () => {
      const baseStyles = {
        transition: 'all 0.2s ease',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
      };

      switch (variant) {
        case 'primary':
          return {
            ...baseStyles,
            backgroundColor: disabled ? 'var(--color-neutral-30)' : 'var(--color-primary)',
            color: disabled ? 'var(--color-neutral-40)' : 'white',
            border: 'none',
            fontWeight: '600',
          };
        case 'secondary':
          return {
            ...baseStyles,
            backgroundColor: 'transparent',
            color: 'var(--color-primary)',
            border: '1px solid var(--color-primary)',
            fontWeight: '600',
          };
        case 'ghost':
          return {
            ...baseStyles,
            backgroundColor: 'transparent',
            color: 'var(--color-neutral-60)',
            border: 'none',
            fontWeight: '500',
          };
        case 'destructive':
          return {
            ...baseStyles,
            backgroundColor: 'var(--color-red-50)',
            color: 'white',
            border: 'none',
            fontWeight: '600',
          };
        default:
          return baseStyles;
      }
    };

    const getSizeStyles = () => {
      switch (size) {
        case 'small':
          return {
            padding: '6px 16px',
            fontSize: '14px',
            height: '32px',
            borderRadius: 'var(--border-radius-14)',
          };
        case 'middle':
          return {
            padding: '10px 20px',
            fontSize: '16px',
            height: '40px',
            borderRadius: 'var(--border-radius-14)',
          };
        case 'large':
          return {
            padding: '14px 24px',
            fontSize: '16px',
            height: '48px',
            borderRadius: 'var(--border-radius-14)',
          };
        default:
          return {};
      }
    };

    const buttonStyles = {
      ...getVariantStyles(),
      ...getSizeStyles(),
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      width: fullWidth ? '100%' : 'auto',
      outline: 'none',
      ...style, // Merge custom styles
    };

    return (
      <button
        ref={ref}
        style={buttonStyles}
        disabled={disabled}
        className={className}
        onMouseEnter={(e) => {
          if (!disabled) {
            if (variant === 'primary') {
              e.currentTarget.style.backgroundColor = 'var(--color-purple-60)';
            } else if (variant === 'secondary') {
              e.currentTarget.style.backgroundColor = 'var(--color-purple-10)';
            } else if (variant === 'ghost') {
              e.currentTarget.style.backgroundColor = 'var(--color-neutral-10)';
            }
          }
        }}
        onMouseLeave={(e) => {
          if (!disabled) {
            if (variant === 'primary') {
              e.currentTarget.style.backgroundColor = 'var(--color-primary)';
            } else if (variant === 'secondary') {
              e.currentTarget.style.backgroundColor = 'transparent';
            } else if (variant === 'ghost') {
              e.currentTarget.style.backgroundColor = 'transparent';
            }
          }
        }}
        {...props}
      >
        {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
        {children}
      </button>
    );
  }
);

GatherButton.displayName = 'GatherButton';