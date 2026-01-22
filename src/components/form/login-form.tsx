'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { CardHeaderForm } from '@/components/card-header-form';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';
import { Form } from '@/components/ui/form';
import { InputForm } from '@/components/ui/input-form';
import { LoadingOnButton } from '@/components/ui/loading';
import { type LoginSchemaType, loginSchema } from '@/validators/signin-validator';

export function LoginForm() {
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
        <form className="grid gap-4">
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

          <Button type="submit" className="w-full" disabled={isSubmitting || !isValid}>
            <LoadingOnButton
              isLoading={isSubmitting}
              defaultText="Entrar"
              onActionText="Entrando..."
            />
          </Button>
        </form>
      </Form>
    </div>
  );
}
