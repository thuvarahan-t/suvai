import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import { TextField } from '../../../components/TextField';
import type { ComponentProps } from 'react';

type AuthFieldProps<T extends FieldValues> = Omit<
  ComponentProps<typeof TextField>,
  'value' | 'error' | 'onChangeText' | 'onBlur' | 'ref'
> & { control: Control<T>; name: FieldPath<T> };

export function AuthField<T extends FieldValues>({
  control,
  name,
  ...props
}: AuthFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...props}
          ref={field.ref}
          value={field.value}
          onChangeText={field.onChange}
          onBlur={field.onBlur}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}
