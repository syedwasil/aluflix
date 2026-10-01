import type { Metadata } from "next";
import DateNightClient from "./DateNightClient";

export const metadata: Metadata = {
  title: "Date Night Roulette | Alu Flix",
  description:
    "Spin the wheel and let fate pick your next movie night together 💕",
};

export default function DateNightPage() {
  return <DateNightClient />;
}
