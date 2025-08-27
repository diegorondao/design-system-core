import React from 'react';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';
import { typography } from '../tokens/typography';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export const Input = ({ label, ...props }: InputProps) => (
  <label style={{ display: 'block', fontFamily: typography.fontFamily, fontSize: typography.fontSize.md }}>
    {label && <span style={{ marginBottom: spacing.xs, display: 'block' }}>{label}</span>}
    <input
      style={{
        padding: spacing.sm,
        border: `1px solid ${colors.secondary}`,
        borderRadius: 4,
        fontFamily: typography.fontFamily,
        fontSize: typography.fontSize.md,
        outline: 'none',
        width: '100%',
        boxSizing: 'border-box',
      }}
      {...props}
    />
  </label>
);
