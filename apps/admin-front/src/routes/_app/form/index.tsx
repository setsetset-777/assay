import { api } from "@/lib/api";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/_app/form/")({
  component: RouteComponent,
  beforeLoad: async () => {
    const forms = await api.getForms();

    return {
      forms: forms ?? [],
    };
  },
  loader: async ({ context }) => {
    return {
      forms: context.forms,
    };
  },
});

function RouteComponent() {
  const { forms } = Route.useLoaderData();
  const { t } = useTranslation();

  return (
    <Layout heading={t("page.forms.heading")}>
      <ul>
        {forms.map(({ name, id }) => (
          <li>
            <Link to={`/form/$formId`} params={{ formId: id }}>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
