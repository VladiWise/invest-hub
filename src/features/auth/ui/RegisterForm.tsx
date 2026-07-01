"use client";

import { FormHeader } from "./FormHeader";
import { Social } from "./Social";

import { useState, useTransition } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";

import Link from "next/link";

import { toast } from "sonner";

import { FormInput } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema } from "../model";
import { FormSeparator } from "./FormSeparator";

import { register } from "@/server/actions/register";

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      fullName: "ivan ivanov",
      email: +new Date() + "@example.com",
      password: "",
      confirmPassword: "",
    },
  });

  async function handleSubmit(data: z.infer<typeof RegisterSchema>) {
    startTransition(async () => {
      const result = await register(data);
      console.log("result", result);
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
        title="Регистрация"
        description="Уже есть аккаунт?"
        linkText="Войти"
        linkHref="/login"
      />
      <CardContent className="grid gap-4">
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormInput
            name="fullName"
            control={form.control}
            label="Полное имя"
            placeholder="Иван Иванов"
            icon={<User size={18} />}
          />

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

          <FormInput
            name="confirmPassword"
            control={form.control}
            label="Подтвердите пароль"
            placeholder="••••••••"
            icon={<Lock size={18} />}
            type={showConfirmPassword ? "text" : "password"}
            rightElement={
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 transition"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
          />

          <Button
            type="submit"
            className="w-full"
            size="lg"
          >
            Создать аккаунт
          </Button>
        </form>

        <FormSeparator />

        <Social />

        <p className="text-muted-foreground text-xs text-center mt-4">
          Регистрируясь, вы соглашаетесь с{" "}
          <Link href="#">
            <Button variant="link" className="text-xs p-0 h-auto">
              условиями использования
            </Button>
          </Link>{" "}
          и{" "}
          <Link href="#">
            {" "}
            <Button variant="link" className="text-xs p-0 h-auto">
              политикой конфиденциальности
            </Button>
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
