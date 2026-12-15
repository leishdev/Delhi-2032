// Photos: free Unsplash licence (https://unsplash.com/license), 3840px masters, checked for
// Olympic rings, Paralympic Agitos and identifiable star athletes. Credits are shown on the hub.
import type { StaticImageData } from "next/image";
import type { Sport } from "@/components/pictograms";
import athleticsAerial from "@/public/photos/athletics-aerial.jpg";
import athleticsBlocks from "@/public/photos/athletics-blocks.jpg";
import athleticsRunner from "@/public/photos/athletics-runner.jpg";
import athleticsTrack from "@/public/photos/athletics-track.jpg";
import badminton from "@/public/photos/badminton.jpg";
import bus from "@/public/photos/bus.jpg";
import dining from "@/public/photos/dining.jpg";
import hockey from "@/public/photos/hockey.jpg";
import indiaGate from "@/public/photos/india-gate.jpg";
import metro from "@/public/photos/metro.jpg";
import physio from "@/public/photos/physio.jpg";
import seats from "@/public/photos/seats.jpg";
import stadiumNight from "@/public/photos/stadium-night.jpg";
import swimming from "@/public/photos/swimming.jpg";
import village from "@/public/photos/village.jpg";
import wrestling from "@/public/photos/wrestling.jpg";

export type PhotoDef = { src: StaticImageData; alt: string; by: string; id: string; position?: string };

export const photos = {
  athleticsBlocks: { src: athleticsBlocks, alt: "Sprinter set in the starting blocks", by: "Braden Collum", id: "9HI8UJMSdZA", position: "50% 60%" },
  athleticsTrack: { src: athleticsTrack, alt: "Curving lanes of a red running track", by: "Yanhao Fang", id: "X--fADxhNIs" },
  athleticsRunner: { src: athleticsRunner, alt: "Runner alone on a red track", by: "Zhivko Minkov", id: "2nUwx5QSJ84", position: "70% 50%" },
  athleticsAerial: { src: athleticsAerial, alt: "Runners seen from above, long shadows on the track", by: "Steven Lelham", id: "atSaEOeE8Nk" },
  swimming: { src: swimming, alt: "Swimmer from above in a turquoise pool", by: "João Marcelo Martins", id: "C-pj1Qtne1g" },
  badminton: { src: badminton, alt: "Shuttlecock over a badminton court", by: "Stephan Rothe", id: "VePgmkq3hHI" },
  hockey: { src: hockey, alt: "Hockey sticks reaching for the ball", by: "Lea Panaino", id: "vOI7ePr8Ttc" },
  wrestling: { src: wrestling, alt: "Two wrestlers grappling on the mat", by: "Chris Chow", id: "TxxSLvOvfCk" },
  stadiumNight: { src: stadiumNight, alt: "Full stadium under floodlights at night", by: "Zoshua Colah", id: "uplPFLDsn84" },
  seats: { src: seats, alt: "Rows of colourful stadium seats beside the track", by: "Taka Zono", id: "9lzWg5OUgAk" },
  indiaGate: { src: indiaGate, alt: "India Gate, New Delhi, at dusk", by: "Shalender Kumar", id: "XjKaPInYVCM", position: "50% 40%" },
  metro: { src: metro, alt: "Delhi Metro train at a platform", by: "Shivansh Singh", id: "HW0bsU2SnmE" },
  bus: { src: bus, alt: "City bus passing a glass building", by: "LEDC", id: "J3rmsz9VvGM", position: "40% 70%" },
  village: { src: village, alt: "Residential blocks around a garden", by: "Jordan Heinz", id: "KxQJt7aWjOk" },
  physio: { src: physio, alt: "Physio guiding an exercise", by: "Sincerely Media", id: "inoZpsBQRqk" },
  dining: { src: dining, alt: "Indian thali with side dishes", by: "Zoshua Colah", id: "gep3f7NQzZY" },
} satisfies Record<string, PhotoDef>;

export type PhotoKey = keyof typeof photos;

const bySport: Record<Sport, PhotoKey> = {
  athletics: "athleticsTrack",
  swimming: "swimming",
  badminton: "badminton",
  hockey: "hockey",
  wrestling: "wrestling",
};
const byEvent: Record<string, PhotoKey> = {
  "mens-100m-final": "athleticsBlocks",
  "mens-100m-semis": "athleticsBlocks",
  "womens-marathon": "athleticsRunner",
  "mens-marathon": "athleticsRunner",
  "womens-400mh-semi": "athleticsAerial",
};

/** The photo for an event: a specific one where it fits, else the sport's. */
export function eventPhoto(e: { id: string; sport: Sport }) {
  return photos[byEvent[e.id] ?? bySport[e.sport]];
}
