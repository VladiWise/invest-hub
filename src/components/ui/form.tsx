import { cn } from "@/lib/utils";

import { Control, FieldValues, Path, Controller } from "react-hook-form";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
type FormInputProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  type?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  description?: string;
};

function CheckboxInput<T extends FieldValues>({
  name,
  control,
  label,
}: FormInputProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { invalid, error } }) => (
        <Field orientation="horizontal" data-invalid={invalid}>
          <Checkbox
            {...field}
            id={name}
            name={name}
            checked={field.value}
            onCheckedChange={field.onChange}
            aria-invalid={invalid}
          />
          <FieldContent>
            <FieldLabel htmlFor={name}>{label}</FieldLabel>
          </FieldContent>
        </Field>
      )}
    />
  );
}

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
          {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}

          <div className="relative">
            {icon && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                {icon}
              </div>
            )}

            <Input
              {...field}
              id={name}
              type={type}
              placeholder={placeholder}
              aria-invalid={invalid}
              className={cn(icon && "pl-10", rightElement && "pr-10")}
            />

            {rightElement}
          </div>

          {description && <FieldDescription>{description}</FieldDescription>}

          <FieldError errors={[error]} />
        </Field>
      )}
    />
  );
}

export { FormInput, CheckboxInput };
