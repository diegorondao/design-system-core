import React from 'react';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
};

export const Card = ({ children, ...props }: CardProps) => (
  <div
    style={{
      background: colors.white,
      border: `1px solid ${colors.secondary}`,
      borderRadius: 8,
      padding: spacing.lg,
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    }}
    {...props}
  >
    {children}
  </div>
);
