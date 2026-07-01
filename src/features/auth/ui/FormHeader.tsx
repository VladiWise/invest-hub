import { Button } from "@/components/ui/button";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeSwitch } from "@/components/ui/theme-switch";

import Link from "next/link";

type FormHeaderProps = {
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
};

export function FormHeader({
  title,
  description,
  linkText,
  linkHref,
}: FormHeaderProps) {
  return (
    <CardHeader className="flex flex-row justify-between">
      <div>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {description}{" "}
          <Link href={linkHref}>
            <Button variant="link" className="p-0 h-auto">
              {linkText}
            </Button>
          </Link>
        </CardDescription>
      </div>
      <ThemeSwitch />
    </CardHeader>
  );
}
