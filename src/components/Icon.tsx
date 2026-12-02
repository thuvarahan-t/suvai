import type { ComponentProps } from 'react';
import Feather from 'react-native-vector-icons/Feather';

export type FeatherName = ComponentProps<typeof Feather>['name'];

type Props = {
  name: FeatherName;
  size: number;
  color: string;
};

export function Icon({ name, size, color }: Props) {
  return <Feather accessible={false} name={name} size={size} color={color} />;
}
