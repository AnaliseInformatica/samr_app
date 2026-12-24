interface TableCheckboxInputProps {
  id?: string | undefined;
  name?: string | undefined;
  checked?: boolean | undefined;
  value?: string | number | readonly string[] | undefined;
  onChange?: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

export default function TableCheckbox({
  id,
  name,
  checked,
  value,
  onChange,
}: TableCheckboxInputProps) {
  return (
    <td className="w-12 place-items-center text-center">
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        value={value}
        onChange={onChange}
        className="h-4 w-4 accent-accent-foreground border border-input"
      />
    </td>
  );
}
