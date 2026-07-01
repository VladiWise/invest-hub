"use client";
import { useState, useTransition } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";

import { toast } from "sonner";

import { Social } from "./Social";
import { FormHeader } from "./FormHeader";

import { FormInput, CheckboxInput } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema } from "../model";
import { FormSeparator } from "./FormSeparator";

import { login } from "@/server/actions/login";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "test@example.com",
      password: "",
      remember: false,
    },
  });

  async function handleSubmit(data: z.infer<typeof LoginSchema>) {
    startTransition(async () => {
      const result = await login(data);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <Card>
      {isPending && <Loading />}
      <FormHeader
        title="Вход в систему"
        description="Нет аккаунта?"
        linkText="Зарегистрироваться"
        linkHref="/register"
      />
      <CardContent className="grid gap-4">
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
          <FormInput
            name="email"
            control={form.control}
            label="Почта"
            placeholder="ivan@example.com"
            icon={<Mail size={18} />}
          />

          <FormInput
            name="password"
            control={form.control}
            label="Пароль"
            placeholder="••••••••"
            icon={<Lock size={18} />}
            type={showPassword ? "text" : "password"}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 transition"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
          />

          <div className="flex items-center justify-between">
            <CheckboxInput
              name="remember"
              control={form.control}
              label="Запомнить меня"
            />

            <a href="#" className="text-sm transition">
              <Button type="button" variant="link" className="p-0 h-auto">
                Забыли пароль?
              </Button>
            </a>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Войти
          </Button>
        </form>

        <FormSeparator />

        <Social />
      </CardContent>
    </Card>
  );
}
