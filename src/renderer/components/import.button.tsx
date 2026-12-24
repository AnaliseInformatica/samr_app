import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import Upload from "../../assets/upload.svg";

interface ImportButtonProps {
  disabled?: boolean | undefined;
  ref?: React.RefObject<HTMLInputElement | null> | undefined;
  onChange?: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

export default function Import({ disabled, ref, onChange }: ImportButtonProps) {
  return (
    <>
      <input
        hidden
        type="file"
        ref={ref}
        multiple={false}
        accept=".csv, .xlsx, .xls"
        onChange={onChange}
      ></input>
      <button
        id="import"
        type="button"
        disabled={disabled}
        onClick={() => ref?.current?.click()}
        className="grid size-10 place-items-center rounded-lg border border-input text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:border-primary"
      >
        {disabled ? (
          <Ring size={16} stroke={2} color="#34C759" />
        ) : (
          <Upload className="size-4"></Upload>
        )}
      </button>
    </>
  );
}
