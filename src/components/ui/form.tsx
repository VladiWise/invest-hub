import { Control, FieldValues, Path, Controller } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
type FormInputProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder?: string;
  type?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  description?: string;
};

function FormInput<T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = "text",
  icon,
  rightElement,
  description,
}: FormInputProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { invalid, error } }) => (
        <Field data-invalid={invalid}>
          <FieldLabel htmlFor={name} className="text-slate-300">
            {label}
          </FieldLabel>

          <div className="relative">
            {icon && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                {icon}
              </div>
            )}

            <Input
              {...field}
              id={name}
              type={type}
              placeholder={placeholder}
              aria-invalid={invalid}
              className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus-visible:border-blue-500 focus-visible:ring-0"
            />

            {rightElement}
          </div>

          {description && (
            <p className="text-muted-foreground text-xs">{description}</p>
          )}

          <FieldError errors={[error]} />
        </Field>
      )}
    />
  );
}

export { FormInput };
