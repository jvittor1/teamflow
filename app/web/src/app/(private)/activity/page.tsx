import { UserAvatar } from "@/components/shared/user-avatar";
import { activityGroups } from "@/lib/mock/activity";
import { userName } from "@/lib/mock/tasks";

function DayDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 px-5 pt-5 pb-2" role="separator">
      <div className="bg-border h-px flex-1" />
      <span className="text-muted-foreground text-xs font-medium">{label}</span>
      <div className="bg-border h-px flex-1" />
    </div>
  );
}

export default function Activity() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-4 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Activity</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Tudo o que aconteceu nas tarefas e conversas que envolvem você.
        </p>
      </div>

      <section className="bg-card rounded-xl border pb-2">
        {activityGroups.map((group) => (
          <div key={group.label}>
            <DayDivider label={group.label} />
            <ul>
              {group.items.map((a) => {
                const name = userName(a.userId);
                return (
                  <li
                    key={a.id}
                    className="flex items-start gap-3 border-b px-5 py-3.5 text-sm last:border-b-0"
                  >
                    <UserAvatar id={a.userId} name={name} />
                    <p className="min-w-0">
                      <span className="font-semibold">{name}</span> {a.verb}
                      {a.target && <> “{a.target}”</>}
                      {a.rest && <> {a.rest}</>}
                      <span className="text-muted-foreground mt-0.5 block text-xs">
                        {a.time}
                      </span>
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
