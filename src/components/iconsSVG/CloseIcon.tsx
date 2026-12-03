import { Icon } from './Icon';
import type { IconProps } from './Icon';

export const CloseIcon = (props: Omit<IconProps, 'children' | 'viewBox'>) => (
  <Icon {...props} viewBox="0 0 26 26">
    <path
      d="M18 6L6 18M6 6l12 12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Icon>
);
