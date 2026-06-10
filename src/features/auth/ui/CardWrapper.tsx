import { AuthHeader } from "./AuthHeader";
import { AuthFooter } from "./AuthFooter";
export function CardWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-md">
        <AuthHeader />
        {children}
        <AuthFooter />
      </div>
    </div>
  );
}
