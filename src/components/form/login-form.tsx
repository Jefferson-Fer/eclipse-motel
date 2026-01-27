'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { signInPasswordAction } from '@/actions/auth/login-action';
import { CardHeaderForm } from '@/components/card-header-form';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';
import { Form } from '@/components/ui/form';
import { InputForm } from '@/components/ui/input-form';
import { LoadingOnButton } from '@/components/ui/loading';
import { type LoginSchemaType, loginSchema } from '@/validators/signin-validator';

export function LoginForm() {
  const router = useRouter();

  const { execute, isPending } = useAction(signInPasswordAction, {
    onSuccess: ({ data }) => {
      if (data?.redirectTo) {
        router.push(data.redirectTo);
      }
    },
    onError: () => {
      toast.error('Falha ao logar', {
        description: 'Por favor, verifique suas credenciais',
      });
    },
  });

  const formMethods = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
  });

  const {
    formState: { isSubmitting, isValid },
  } = formMethods;

  return (
    <div className="flex flex-col gap-6 p-4">
      <CardHeaderForm
        title="Faça login"
        description="Preencha o formulário para acessar sua conta."
      />
      <Form {...formMethods}>
        <form onSubmit={formMethods.handleSubmit(execute)} className="grid gap-4">
          <InputForm name="email" label="E-mail" type="email" placeholder="meu@email.com" />
          <InputForm name="password" label="Senha" type="password" placeholder="****" toogleView />

          <ButtonLink
            href="/recuperar-senha"
            variant="link"
            size="sm"
            className="justify-self-end underline"
          >
            Esqueceu sua senha?
          </ButtonLink>

          <Button type="submit" className="w-full" disabled={isSubmitting || !isValid || isPending}>
            <LoadingOnButton
              isLoading={isPending}
              defaultText="Entrar"
              onActionText="Entrando..."
            />
          </Button>
        </form>
      </Form>
    </div>
  );
}
