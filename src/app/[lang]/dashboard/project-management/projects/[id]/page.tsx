import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import ProjectDetails from "./components/ProjectDetails";

export default async function ProjectDetailsPage({
  params,
}: {
  params: LocaleParams & { id: string };
}) {
  const { lang, id } = await params;
  const dict = await getDictionary(lang);

  return (
    <div>
      <ProjectDetails dict={dict} lang={lang} projectId={parseInt(id)} />
    </div>
  );
}