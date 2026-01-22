'use client';

import { ErrorMessage } from '@hookform/error-message';
import type { ReactNode } from 'react';
import { useFormContext } from 'react-hook-form';

import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input, type InputProps, inputVariants } from '@/components/ui/input/index';
import { InputPassword } from '@/components/ui/input-password';
import { cn } from '@/lib/utils';
import { Skeleton } from '../skeleton';

type InputFormProps = Omit<InputProps, 'name'> & {
  name: string;
  label?: string;
  labelSupport?: ReactNode;
  toogleView?: boolean;
  classContainer?: string;
  description?: string;
};

const InputForm = ({
  name,
  label,
  labelSupport,
  required,
  radii,
  className,
  type = 'text',
  toogleView,
  classContainer,
  description,
  ...rest
}: InputFormProps) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const Component = type === 'password' && toogleView ? InputPassword : Input;

  return (
    <FormItem className={cn('none] flex w-full flex-col [user-select:', classContainer)}>
      {label && (
        <FormLabel className="flex items-center justify-between font-bold" htmlFor={name}>
          {label}
          {labelSupport}
        </FormLabel>
      )}
      <FormControl>
        <div>
          <Component
            type={type}
            id={name}
            {...rest}
            {...register(name, { required, onChange: rest.onChange })}
            className={cn(inputVariants({ radii, className }))}
          />
          <ErrorMessage
            errors={errors}
            name={name}
            render={({ message }) => <FormMessage>{message}</FormMessage>}
          />
          {description && <FormDescription>{description}</FormDescription>}
        </div>
      </FormControl>
    </FormItem>
  );
};

const InputFormSkeleton = ({ label }: InputFormProps) => {
  return (
    <div className="flex w-full flex-col gap-1">
      {label && <div className="flex items-center justify-between font-bold">{label}</div>}
      <Skeleton className="h-9 w-full" />
    </div>
  );
};

export { InputForm, InputFormSkeleton };
