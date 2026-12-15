import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function Privacy() {
  return (
    <div className="mx-auto flex max-w-[960px] flex-col gap-6 px-5 pt-10 pb-24 md:px-10 lg:pt-16">
      <h1 className="t-web-display">Privacy</h1>
      <div className="t-web-body flex flex-col gap-4 text-ink-2">
        <p>This is a design prototype. It has no accounts, no backend and no analytics.</p>
        <p>
          Choices you make, such as followed events, checklists, notes and demo orders, are saved only in this browser’s local storage so the prototype remembers them.
          Clearing your browser data removes them.
        </p>
        <p>The checkout never asks for card or bank details, and nothing you type is sent anywhere.</p>
      </div>
    </div>
  );
}
