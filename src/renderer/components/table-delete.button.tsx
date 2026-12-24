import X from "../../assets/x.svg";

interface TableDeleteButtonProps {
  id?: string | undefined;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function TableDelete({ id, onClick }: TableDeleteButtonProps) {
  return (
    <td className="pr-4">
      <button
        id={id}
        type="button"
        onClick={onClick}
        className="grid size-8 place-items-center rounded-md border border-card text-muted-foreground hover:border-danger hover:text-danger"
      >
        <X className="size-4"></X>
      </button>
    </td>
  );
}
