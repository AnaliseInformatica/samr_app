import Funnel from "../../assets/funnel.svg";

interface FilterButtonProps {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Filter({ onClick }: FilterButtonProps) {
  return (
    <button
      id="filter"
      type="button"
      onClick={onClick}
      className="grid size-10 place-items-center rounded-lg border border-input text-muted-foreground transition-colors hover:border-primary hover:text-primary"
    >
      <Funnel className="size-4"></Funnel>
    </button>
  );
}
