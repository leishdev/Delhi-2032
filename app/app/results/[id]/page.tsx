import { LiveResults } from "./live-results";

export const metadata = { title: "Live results" };


export function generateStaticParams() {
  return [{ id: "mens-100m-final" }];
}

// Only the men's 100m final has results data in this prototype.
export default function Page() {
  return <LiveResults />;
}
