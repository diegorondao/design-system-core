import React from 'react';

import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';
import { typography } from '../tokens/typography';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger';
};

const getBg = (variant: string) => {
  if (variant === 'primary') return colors.primary;
  if (variant === 'secondary') return colors.secondary;
  if (variant === 'danger') return colors.danger;
  return colors.primary;
};

export const Button = ({ variant = 'primary', children, ...props }: ButtonProps) => {
  return (
    <button
      style={{
        background: getBg(variant),
        color: colors.white,
        border: 'none',
        borderRadius: 4,
        padding: `${spacing.sm} ${spacing.md}`,
        fontWeight: typography.fontWeight.bold,
        fontFamily: typography.fontFamily,
        fontSize: typography.fontSize.md,
        cursor: 'pointer',
      }}
      {...props}
    >
      {children}
    </button>
  );
};
