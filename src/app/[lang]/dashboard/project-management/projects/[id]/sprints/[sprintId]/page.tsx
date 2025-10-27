import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import SprintKanbanBoard from "./components/SprintKanbanBoard";

export default async function SprintKanbanPage({
  params,
}: {
  params: LocaleParams & { id: string; sprintId: string };
}) {
  const { lang, id, sprintId } = await params;
  const dict = await getDictionary(lang);

  return (
    <div>
      <SprintKanbanBoard 
        dict={dict} 
        lang={lang} 
        projectId={parseInt(id)} 
        sprintId={parseInt(sprintId)}
      />
    </div>
  );
}
