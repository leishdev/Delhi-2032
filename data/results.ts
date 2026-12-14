export type ResultRow = { pos: number; name: string; noc: string; time: string };

/** Men's 100m final, wind +0.6 m/s (Figma 29:1076). */
export const mens100mFinal = {
  eventId: "mens-100m-final",
  wind: "+0.6 m/s",
  status: "Final · Provisional",
  highlight: { title: "Bronze for India", sub: "A. Rathore · national record", value: "9.88" },
  rows: [
    [1, "J. Carter", "USA", "9.81"], [2, "R. Campbell", "JAM", "9.84"], [3, "A. Rathore", "IND", "9.88"], [4, "T. Adeyemi", "GBR", "9.91"],
    [5, "M. Laurent", "CAN", "9.95"], [6, "S. Kiprotich", "KEN", "10.01"], [7, "L. Ferraro", "ITA", "10.04"], [8, "H. Sato", "JPN", "10.09"],
  ].map(([pos, name, noc, time]) => ({ pos, name, noc, time }) as ResultRow),
};

export const medalColor: Record<number, string> = { 1: "var(--medal-gold)", 2: "var(--medal-silver)", 3: "var(--medal-bronze)" };
