import type { Metadata } from "next";
import LoveLetterVault from "./LoveLetterVault";

export const metadata: Metadata = {
  title: "Love Letter Vault | Alu Flix",
  description: "Sealed love letters that unlock on special dates 💌",
};

export default function LettersPage() {
  return <LoveLetterVault />;
}
