import Search from "../../assets/search.svg";

interface SearchBarInputProps {
  value?: string | number | readonly string[] | undefined;
  onChange?: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

export default function SearchBar({ value, onChange }: SearchBarInputProps) {
  return (
    <label className="flex min-w-60 flex-1 items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-ring/30">
      <Search className="size-4 text-muted-foreground"></Search>
      <input
        id="search"
        placeholder="Pesquisar"
        value={value ?? ""}
        onChange={onChange}
        className="w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
      ></input>
    </label>
  );
}
