"use client";
import { useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { athleteTabs, fanTabs, TabBar } from "@/components/tab-bar";
import {
  Button, Chip, DateStrip, EventRow, GroupedList, LivePill, SectionHeader, SegmentedControl, Sheet, SportTile, Toggle,
} from "@/components/ui";
import type { Sport } from "@/components/pictograms";

const sports: Sport[] = ["athletics", "swimming", "badminton", "hockey", "wrestling"];
const icons: IconName[] = ["home", "calendar", "ticket", "map", "person", "chevron", "search", "bell", "metro", "access", "clock", "plus", "back", "share", "star", "food", "gate", "heart"];
const days = [
  { id: "27", day: "Tue", date: "27" }, { id: "28", day: "Wed", date: "28" }, { id: "29", day: "Thu", date: "29" },
  { id: "30", day: "Fri", date: "30" }, { id: "31", day: "Sat", date: "31" }, { id: "1", day: "Sun", date: "1" },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="t-title-2 mb-4">{title}</h2>
      {children}
    </section>
  );
}

export default function ComponentsPage() {
  const [seg, setSeg] = useState<"all" | "following" | "mine">("all");
  const [day, setDay] = useState("30");
  const [on, setOn] = useState(true);
  const [chip, setChip] = useState("Athletics");
  return (
    <main className="fade-in mx-auto max-w-4xl px-6 py-12">
      <h1 className="t-display-l">Shared components</h1>
      <p className="t-body mt-1 text-ink-2">Solid colours, one type family, no borders</p>

      <Block title="Buttons">
        <div className="flex flex-wrap gap-3">
          <Button kind="brand">Add to my day</Button>
          <Button kind="primary">Add to my day</Button>
          <Button kind="secondary">Add to my day</Button>
          <Button kind="inverse">Add to my day</Button>
        </div>
      </Block>

      <Block title="Sport tiles">
        <div className="flex flex-wrap items-end gap-3">
          {sports.map((s) => <SportTile key={s} sport={s} />)}
          {[56, 72].map((n) => <SportTile key={n} sport="athletics" size={n} />)}
        </div>
      </Block>

      <Block title="Icons">
        <div className="flex flex-wrap gap-5">
          {icons.map((n) => (
            <span key={n} className="flex flex-col items-center gap-1">
              <Icon name={n} />
              <span className="t-caption text-ink-2">{n}</span>
            </span>
          ))}
        </div>
      </Block>

      <Block title="Event rows in a grouped list">
        <div className="max-w-[370px]">
          <GroupedList>
            <EventRow sport="athletics" title="Men's 100m Final" subtitle="JLN Stadium" trailing="19:30" href="#" />
            <EventRow sport="hockey" title="India v Australia" subtitle="Men's pool A" trailing="2–1" live href="#" />
            <EventRow sport="swimming" title="Women's 200m freestyle final" subtitle="SPM Aquatics Centre" trailing="16:30" dimmed />
          </GroupedList>
        </div>
      </Block>

      <Block title="Filters and live status">
        <div className="flex flex-wrap items-center gap-2">
          {["Athletics", "Hockey", "Swimming"].map((c) => (
            <Chip key={c} selected={chip === c} onClick={() => setChip(c)}>{c}</Chip>
          ))}
          <LivePill />
        </div>
      </Block>

      <Block title="Segmented control, toggle, date strip">
        <div className="max-w-[370px] space-y-4">
          <SegmentedControl
            label="Filter events"
            value={seg}
            onChange={setSeg}
            options={[{ value: "all", label: "All events" }, { value: "following", label: "Following" }, { value: "mine", label: "My tickets" }]}
          />
          <div className="flex items-center justify-between rounded-[24px] bg-surface px-4 py-3">
            <span className="t-body">Step-free routes</span>
            <Toggle label="Step-free routes" checked={on} onChange={setOn} />
          </div>
          <DateStrip days={days} value={day} onChange={setDay} />
        </div>
      </Block>

      <Block title="Section header and sheet">
        <div className="flex max-w-[402px] flex-col gap-3 overflow-hidden rounded-[24px] bg-sunken pt-4">
          <div className="px-4"><SectionHeader title="Happening now" href="#" /></div>
          <Sheet>
            <p className="t-title-1">6 min to your seat</p>
            <p className="t-subhead text-ink-2">Step-free route to Sector 13</p>
          </Sheet>
        </div>
      </Block>

      <Block title="Tab bars">
        <div className="space-y-4">
          <div className="relative h-[72px] max-w-[402px] overflow-hidden rounded-[24px]"><TabBar tabs={fanTabs} label="Fan app" /></div>
          <div className="relative h-[72px] max-w-[402px] overflow-hidden rounded-[24px]"><TabBar tabs={athleteTabs} label="Athlete app" /></div>
        </div>
      </Block>
    </main>
  );
}
