import { Separator } from "@/components/ui/separator";

export function FormSeparator() {
  return (
    <div className="flex items-center gap-4">
      <Separator className="flex-1" />
      <span>или</span>
      <Separator className="flex-1" />
    </div>
  );
}
