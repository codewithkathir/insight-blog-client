'use client';

import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface FormSubmitButtonProps {
  isLoading?: boolean;
  label?: string;
  loadingLabel?: string;
}

export function FormSubmitButton({
  isLoading,
  label = 'Save',
  loadingLabel = 'Saving...',
}: FormSubmitButtonProps) {
  return (
    <Button type="submit" disabled={isLoading}>
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      {isLoading ? loadingLabel : label}
    </Button>
  );
}
