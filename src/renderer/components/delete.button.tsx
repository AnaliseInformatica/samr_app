import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import X from "../../assets/x.svg";

interface DeleteButtonProps {
  disabled?: boolean | undefined;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Delete({ disabled, onClick }: DeleteButtonProps) {
  return (
    <button
      id="delete"
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-lg border border-input text-muted-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {disabled ? (
        <Ring size={16} stroke={2} color="#34C759" />
      ) : (
        <X className="size-4"></X>
      )}
    </button>
  );
}
