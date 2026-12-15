// Athlete profile. Not a separate Figma screen: it reuses the fan Profile layout (29:1077)
// so the Me tab works and the same access settings apply in the athlete app.
import { ProfileScreen } from "@/components/profile";
import { ATHLETE } from "@/data/athlete";

export const metadata = { title: "Profile" };

export default function AthleteProfile() {
  return (
    <ProfileScreen
      name={ATHLETE.name}
      subtitle={`Athlete · ${ATHLETE.team}`}
      initials={ATHLETE.initials}
      avatarClass="bg-[var(--sport-athletics)] text-white"
      prefs={[
        { icon: "calendar", label: "My events", value: "100m", href: "/athlete/competition" },
        { icon: "bell", label: "Notifications", value: "On" },
        { icon: "map", label: "Language", value: "English" },
      ]}
    />
  );
}
