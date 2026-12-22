import { Link } from "@tanstack/react-router";
import "./Button.scss";

interface Props {
  label: string;
  to: string;
}

export function ButtonLink({ label, to }: Props) {
  return (
    <Link to={to} className="button">
      {label}
    </Link>
  );
}
