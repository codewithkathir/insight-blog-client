'use client';

import { useFormContext } from 'react-hook-form';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface FormTextareaProps {
  name: string;
  label: string;
  placeholder?: string;
  rows?: number;
}

export function FormTextarea({ name, label, placeholder, rows = 4 }: FormTextareaProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message as string | undefined;

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Textarea id={name} placeholder={placeholder} rows={rows} {...register(name)} />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
