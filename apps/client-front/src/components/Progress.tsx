import "./Progress.scss";
import type { ProgressStep } from "@/types";
import { Link } from "@tanstack/react-router";
import clsx from "clsx";

interface Props {
  steps: Pick<ProgressStep, "title" | "href">[];
  active: number;
  isSuccess?: boolean;
}

export function Progress({ steps, active, isSuccess }: Props) {
  return (
    <ul className={clsx("progress", { "progress--success": isSuccess })}>
      {isSuccess ? (
        <li className="progress__step progress__step--success"></li>
      ) : (
        steps.map(({ title, href }, index) => (
          <li
            className={clsx("progress__step", {
              "progress__step--active": index < active + 1,
            })}
            key={index}
          >
            <Link className="progress__link" to={href} title={title} />
          </li>
        ))
      )}
    </ul>
  );
}
