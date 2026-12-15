// 08 Profile and accessibility (Figma 29:1077). Toggles persist and change Wayfinding and Checkout.
import { ProfileScreen } from "@/components/profile";
import { FAN_NAME } from "@/data/events";

export const metadata = { title: "Profile" };

export default function Profile() {
  return (
    <ProfileScreen
      name={FAN_NAME}
      subtitle="Spectator · 3 tickets"
      initials="A"
      avatarClass="bg-brand text-[var(--text-on-brand)]"
      prefs={[
        { icon: "star", label: "Following", value: "India, Athletics, Hockey", href: "/app/schedule" },
        { icon: "bell", label: "Notifications", value: "On" },
        { icon: "map", label: "Language", value: "English" },
      ]}
    />
  );
}
