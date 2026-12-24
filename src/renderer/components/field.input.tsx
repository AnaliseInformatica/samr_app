import { Field, Label } from "@headlessui/react";
import { SVGProps } from "react";
import { IMaskInput } from "react-imask";

interface FieldInputProps {
  id: string;
  label?: string;
  mask?: string[];
  colSpan?: number | "full";
  maxLength?: number | undefined;
  type?: React.HTMLInputTypeAttribute;
  value?: string | number | readonly string[] | undefined;
  onChange?: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  icon?: React.ComponentType<SVGProps<SVGSVGElement>>;
}

export default function FieldInput({
  id,
  label,
  mask,
  colSpan,
  maxLength,
  type,
  value,
  onChange,
  icon: Icon,
}: FieldInputProps) {
  return (
    <Field
      className={`${colSpan ? `lg:col-span-${colSpan}` : "lg:col-span-full"}`}
    >
      <Label className="block text-sm font-medium text-foreground">
        {label}
      </Label>
      <div className="relative mt-1.5">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        )}
        {mask ? (
          <IMaskInput
            id={id}
            type={type}
            mask={mask}
            unmask={true}
            value={value}
            onAccept={(value: string) =>
              onChange?.({
                target: { id, value },
              } as React.ChangeEvent<HTMLInputElement>)
            }
            maxLength={maxLength}
            className={`w-full rounded-lg border border-input bg-background py-2.5 text-sm outline-hidden transition placeholder:text-muted-foreground focus-within:ring-2 focus-within:ring-ring/30 ${
              Icon ? "pl-9 pr-3" : "px-3"
            }`}
          />
        ) : (
          <input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            maxLength={maxLength}
            className={`w-full rounded-lg border border-input bg-background py-2.5 text-sm outline-hidden transition placeholder:text-muted-foreground focus-within:ring-2 focus-within:ring-ring/30 ${
              Icon ? "pl-9 pr-3" : "px-3"
            }`}
          />
        )}
      </div>
    </Field>
  );
}
