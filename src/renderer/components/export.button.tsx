import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import Download from "../../assets/download.svg";

interface ExportButtonProps {
  disabled?: boolean | undefined;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Export({ disabled, onClick }: ExportButtonProps) {
  return (
    <button
      id="export"
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-lg border border-input text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:border-primary"
    >
      {disabled ? (
        <Ring size={16} stroke={2} color="#34C759" />
      ) : (
        <Download className="size-4"></Download>
      )}
    </button>
  );
}
