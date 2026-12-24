import { Link, To } from "react-router-dom";
import Pen from "../../assets/pen.svg";

interface TableEditButtonProps {
  id: string | undefined;
  to: To;
  state?: any;
}

export default function TableEdit({ id, to, state }: TableEditButtonProps) {
  return (
    <td className="pr-4">
      <Link
        id={id}
        type="button"
        to={to}
        state={state}
        className="grid size-8 place-items-center rounded-md border border-card text-muted-foreground hover:border-warning hover:text-warning"
      >
        <Pen className="size-4"></Pen>
      </Link>
    </td>
  );
}
