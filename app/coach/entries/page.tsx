// Not in Figma: confirmed entries for the athletics squad.
import { squad } from "@/data/coach";

export const metadata = { title: "Entries" };

export default function Entries() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex min-h-11 items-center">
        <h1 className="t-display-l">Entries</h1>
      </header>
      <section aria-labelledby="ent-h" className="overflow-x-auto rounded-[24px] bg-surface">
        <h2 id="ent-h" className="sr-only">Confirmed entries</h2>
        <table className="w-full min-w-[520px] narrow:min-w-0 border-collapse text-left">
          <thead>
            <tr className="t-footnote text-ink-2">
              <th scope="col" className="px-5 pt-4 pb-3 font-normal">Athlete</th>
              <th scope="col" className="pt-4 pb-3 font-normal">Event</th>
              <th scope="col" className="pt-4 pr-5 pb-3 text-right font-normal narrow:hidden">Entry</th>
            </tr>
          </thead>
          <tbody>
            {squad.map((a) => (
              <tr key={a.id} >
                <th scope="row" className="t-subhead-strong px-5 py-3.5">{a.name}</th>
                <td className="t-subhead py-3.5">{a.event}</td>
                <td className="t-subhead-strong py-3.5 pr-5 text-right text-success-ink narrow:hidden">Confirmed</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="t-footnote text-ink-2">Entries closed on 12 July. Changes go through the team leader.</p>
    </div>
  );
}
