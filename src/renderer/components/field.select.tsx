import {
  Field,
  Label,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import Chevron from "../../assets/chevron.svg";

interface FieldSelectProps<T> {
  id: string;
  label?: string;
  options: T[];
  colSpan?: number | 'full';
  value?: string;
  getOptionKey: (option: T) => string;
  getOptionLabel: (option: T) => string;
  onChange?:  (value: string) => void;
}

export default function FieldSelect<T>({
  id,
  label,
  options,
  colSpan,
  value,
  getOptionKey,
  getOptionLabel,
  onChange,
}: FieldSelectProps<T>) {
  const selectedOption = options.find(
    (option) => getOptionKey(option) === value,
  );

  return (
    <Field className={`${colSpan ? `lg:col-span-${colSpan}` : "lg:col-span-full"}`}>
      <Label className="block text-sm font-medium text-foreground">
        {label}
      </Label>
      <Listbox value={value} onChange={onChange}>
        <ListboxButton
          id={id}
          className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2.5 text-left text-sm outline-hidden transition focus:shadow-(--shadow) data-open:shadow-(--shadow-t) data-open:rounded-b-none data-open:border-b-0"
        >
          {selectedOption ? (
            getOptionLabel(selectedOption)
          ) : (
            <span className="text-muted-foreground">Selecione uma opção</span>
          )}
          <Chevron className="size-3 rotate-90" />
        </ListboxButton>
        <ListboxOptions
          anchor="bottom"
          transition
          className="z-10 w-(--button-width) p-1 overflow-auto rounded-b-lg border border-input border-t-0 bg-background text-sm shadow-(--shadow-b) transition duration-100 ease-out empty:invisible data-closed:scale-95 data-closed:opacity-0"
        >
          {options.map((option) => (
            <ListboxOption
              key={getOptionKey(option)}
              value={getOptionKey(option)}
              className="cursor-pointer rounded-md px-3 py-2 text-muted-foreground data-focus:bg-accent data-focus:text-accent-foreground"
            >
              {getOptionLabel(option)}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </Listbox>
    </Field>
  );
}
