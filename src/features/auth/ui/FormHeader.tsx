import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
    <CardHeader>
      <CardTitle className="text-2xl text-white">{title}</CardTitle>
      <CardDescription className="text-muted-foreground">
        {description}{" "}
        <Link
          href={linkHref}
          className="text-blue-500 hover:text-blue-400 transition"
        >
          {linkText}
        </Link>
      </CardDescription>
    </CardHeader>
  );
}
