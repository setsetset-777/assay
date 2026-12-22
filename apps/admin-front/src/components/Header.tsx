import "./Header.scss";

import LogoAssay from "@/assets/svgs/assay-logo.svg?react";
import { ButtonLink } from "@/components/ButtonLink";
import { useTranslation } from "react-i18next";
import useSession from "@/hooks/useSession";
import { Avatar } from "@/components/Avatar";
import { Link } from "@tanstack/react-router";

export function Header() {
  const { t } = useTranslation();
  const { user } = useSession();

  return (
    <header className="header">
      <div>
        <Link to="/">
          <LogoAssay className="header__logo" />
        </Link>
      </div>
      <ul className="header__actions">
        <li>
          <ButtonLink to="/form/new" label={t("global.actions.newForm")} />
        </li>
        <li>
          <Avatar name={user.name} />
        </li>
      </ul>
    </header>
  );
}
