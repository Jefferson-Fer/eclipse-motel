'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useAction } from 'next-safe-action/hooks';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { signUpProfileAction } from '@/actions/profile/signup-profile-action';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { LoadingOnButton } from '@/components/ui/loading';
import { type SignUpSchemaType, signUpSchema } from '@/validators/signup-validator';
import { InputForm } from '../ui/input-form';

export function SignupForm() {
  const { execute, isPending } = useAction(signUpProfileAction, {
    onSuccess: ({ data }) => {
      if (data?.redirectTo) {
        toast.success('Cadastro realizado com sucesso', {
          description: 'Você receberá um e-mail com as instruções para acessar o sistema.',
        });
        formMethods.reset();
      }
    },
    onError: ({ error }) => {
      toast.error('Erro', {
        description: error?.serverError ?? 'Ocorreu um erro ao cadastrar',
      });

      reset();
    },
  });

  const formMethods = useForm<SignUpSchemaType>({
    resolver: zodResolver(signUpSchema),
  });

  const {
    reset,
    formState: { isSubmitting },
  } = formMethods;

  return (
    <Form {...formMethods}>
      <form onSubmit={formMethods.handleSubmit(execute)} className="grid gap-4">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <InputForm name="name" label="Nome" type="text" placeholder="ex: Jhon" />
          <InputForm name="lastName" label="Sobrenome" type="text" placeholder="ex: Doe" />
        </div>

        <InputForm name="email" label="E-mail" type="email" placeholder="meu@email.com" />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <InputForm name="password" label="Senha" type="password" placeholder="****" toogleView />

          <InputForm
            name="confirmPassword"
            label="Confirmar Senha"
            type="password"
            placeholder="****"
            toogleView
          />
        </div>

        <div className="flex w-full flex-col justify-start gap-2 sm:flex-row">
          <Button variant="outline" type="reset" disabled={isSubmitting || isPending}>
            <Icons.trash className="size-4" />
            Limpar
          </Button>
          <Button type="submit" disabled={isSubmitting || isPending}>
            <LoadingOnButton
              isLoading={isPending}
              defaultText="Cadastrar"
              onActionText="Cadastrando..."
            />
          </Button>
        </div>
      </form>
    </Form>
  );
}
