// "sv-SE" formata como AAAA-MM-DD no fuso local, bom para comparar datas.
export const todayISO = () => new Date().toLocaleDateString("sv-SE");

export function addDaysISO(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("sv-SE");
}

export function formatDue(iso: string) {
  return new Date(`${iso}T00:00:00`)
    .toLocaleDateString("pt-BR", { day: "numeric", month: "short" })
    .replace(" de ", " ")
    .replace(".", "");
}
