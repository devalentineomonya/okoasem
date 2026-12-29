import React from 'react';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';

export interface IconProps {
  icon: IconSvgElement;
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
  fill?: string;
}

export const Icon: React.FC<IconProps> = ({
  icon,
  size = 16,
  color = 'currentColor',
  strokeWidth = 1.8,
  className,
  style,
  fill,
}) => (
  <HugeiconsIcon
    icon={icon}
    size={size}
    color={color}
    strokeWidth={strokeWidth}
    className={className}
    style={style}
    fill={fill}
  />
);
