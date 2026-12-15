// Not in Figma: confirmed entries for the athletics squad.
import { squad } from "@/data/coach";

export const metadata = { title: "Entries" };

export default function Entries() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="t-subhead text-ink-2">Team India · Athletics</p>
        <h1 className="t-display-l">Entries</h1>
      </header>
      <section aria-labelledby="ent-h" className="overflow-x-auto rounded-[20px] bg-surface">
        <h2 id="ent-h" className="sr-only">Confirmed entries</h2>
        <table className="w-full min-w-[520px] border-collapse text-left">
          <thead>
            <tr className="t-footnote text-ink-2">
              <th scope="col" className="px-5 pt-4 pb-3 font-normal">Athlete</th>
              <th scope="col" className="pt-4 pb-3 font-normal">Event</th>
              <th scope="col" className="pt-4 pr-5 pb-3 text-right font-normal">Entry</th>
            </tr>
          </thead>
          <tbody>
            {squad.map((a, i) => (
              <tr key={a.id} className={i < squad.length - 1 ? "border-b border-subtle" : ""}>
                <th scope="row" className="t-subhead-strong px-5 py-3.5">{a.name}</th>
                <td className="t-subhead py-3.5">{a.event}</td>
                <td className="t-subhead-strong py-3.5 pr-5 text-right text-success-ink">Confirmed</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="t-footnote text-ink-2">Entries closed on 12 July. Changes go through the team leader.</p>
    </div>
  );
}
