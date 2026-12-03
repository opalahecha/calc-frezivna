import { Icon } from './Icon';
import type { IconProps } from './Icon';

const rotation = { down: 0, left: 90, up: 180, right: -90 };

type Props = Omit<IconProps, 'children' | 'viewBox'> & {
  direction?: keyof typeof rotation;
};

export const ChevronIcon = ({ direction = 'down', ...props }: Props) => (
  <Icon {...props}>
    <path
      d="m2 5 6 6 6-6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform={`rotate(${rotation[direction]} 8 8)`}
    />
  </Icon>
);
