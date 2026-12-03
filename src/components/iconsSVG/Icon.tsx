import { useId } from 'react';
import type { ComponentPropsWithoutRef } from 'react';

export type IconProps = Omit<
  ComponentPropsWithoutRef<'svg'>,
  'width' | 'height'
> & {
  size?: number | string;
  title?: string | null;
};

export const Icon = ({
  size = 16,
  title,
  viewBox = '0 0 16 16',
  children,
  ...props
}: IconProps) => {
  const titleId = useId();

  return (
    <svg
      {...props}
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      focusable="false"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-labelledby={title ? titleId : undefined}
    >
      {title && <title id={titleId}>{title}</title>}
      {children}
    </svg>
  );
};
