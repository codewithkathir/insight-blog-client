'use client';

import Link from 'next/link';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormInput } from '@/components/forms/form-input';
import { FormSubmitButton } from '@/components/forms/form-submit-button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';
import { useState } from 'react';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const methods = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await registerUser(data.name, data.email, data.password);
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md border-slate-200 shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-slate-900">Create account</CardTitle>
          <CardDescription>Join the AI Blog Platform</CardDescription>
        </CardHeader>
        <CardContent>
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
              <FormInput name="name" label="Name" placeholder="John Doe" />
              <FormInput name="email" label="Email" type="email" />
              <FormInput name="password" label="Password" type="password" />
              <FormSubmitButton isLoading={loading} label="Register" />
            </form>
          </FormProvider>
          <p className="mt-4 text-center text-sm text-zinc-500">
            Have an account?{' '}
            <Link href={ROUTES.LOGIN} className="font-medium text-slate-900 hover:text-slate-700 hover:underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
