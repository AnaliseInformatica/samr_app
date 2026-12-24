import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import Chevron from "../../assets/chevron.svg";
import X from "../../assets/x.svg";

interface SearchComboboxInputProps<T> {
  options: T[];
  value: T[];
  valueKey: string | string[];
  query?: string | undefined;
  placeholder?: string | undefined;
  getOptionKey: (option: T) => string;
  getOptionLabel: (option: T) => string;
  onChange?: (value: T[]) => void;
  onQueryChange?: React.ChangeEventHandler<HTMLInputElement>;
  removeOptionHandler?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function SearchCombobox<T>({
  options,
  value,
  valueKey,
  query,
  onChange,
  onQueryChange,
  getOptionKey,
  getOptionLabel,
  removeOptionHandler,
  placeholder = "Pesquisar",
}: SearchComboboxInputProps<T>) {
  return (
    <Combobox multiple value={value.map((v) => v)} onChange={onChange}>
      <div className="flex flex-col grow gap-1">
        {value.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {value.map((option) => (
              <span
                key={getOptionKey(option)}
                className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs text-foreground"
              >
                {getOptionLabel(option)}
                <button
                  type="button"
                  data-id={valueKey}
                  name={getOptionKey(option)}
                  onClick={removeOptionHandler}
                  className="rounded-sm text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="relative w-full">
          <ComboboxInput
            value={query}
            placeholder={placeholder}
            onChange={onQueryChange}
            className="w-full border border-input focus-within:shadow-[0_2px_0_0,0_-2px_0_0,2px_0_0_0,-2px_0_0_0] shadow-ring/30 rounded-lg bg-background py-2 px-3 text-sm text-foreground outline-hidden placeholder:text-muted-foreground data-open:rounded-b-none data-open:border-b-0 data-open:shadow-[0_-2px_0_0,2px_0_0_0,-2px_0_0_0]"
          />
          <ComboboxButton className="absolute inset-0 flex h-full w-full items-center justify-end rounded-md py-2 px-3 text-muted-foreground">
            <Chevron className="size-3 rotate-90" />
          </ComboboxButton>
        </div>
      </div>
      <ComboboxOptions
        transition
        anchor="bottom"
        className="z-10 w-(--button-width) p-1 overflow-auto rounded-b-lg border border-input border-t-0 bg-background text-sm shadow-[0_2px_0_0,2px_0_0_0,-2px_0_0_0] shadow-ring/30 transition duration-100 ease-out empty:invisible data-closed:scale-95 data-closed:opacity-0"
      >
        {options.map((option) => (
          <ComboboxOption
            value={option}
            key={getOptionKey(option)}
            className="cursor-pointer rounded-md px-3 py-2 text-muted-foreground data-focus:bg-accent data-focus:text-accent-foreground"
          >
            {getOptionLabel(option)}
          </ComboboxOption>
        ))}
      </ComboboxOptions>
    </Combobox>
  );
}
