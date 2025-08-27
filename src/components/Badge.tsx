import React from 'react';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';
import { typography } from '../tokens/typography';

export type BadgeProps = {
  color?: 'primary' | 'success' | 'danger' | 'warning';
  children: React.ReactNode;
};

const colorMap = {
  primary: colors.primary,
  success: colors.success,
  danger: colors.danger,
  warning: colors.warning,
};

export const Badge = ({ color = 'primary', children }: BadgeProps) => (
  <span
    style={{
      background: colorMap[color],
      color: colors.white,
      borderRadius: 12,
      padding: `0 ${spacing.sm}`,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.bold,
      display: 'inline-block',
      lineHeight: '24px',
      minWidth: 24,
      textAlign: 'center',
    }}
  >
    {children}
  </span>
);
