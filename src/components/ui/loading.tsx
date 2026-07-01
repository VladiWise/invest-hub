import { Spinner } from "@/components/ui/spinner";

export function Loading() {
  return (
    <div className="absolute inset-0 z-100 flex items-center justify-center backdrop-blur-xs">
      <Spinner className="size-28 text-primary" />
    </div>
  );
}
