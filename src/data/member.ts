import type { ImageMetadata } from "astro";
import a from "../assets/members/a.avif";

export interface Member {
  name: string;
  nim: string;
  ig: string;
  img: ImageMetadata;
  artist: string;
  song: string;
  quote: string;
  gender: "boys" | "girls";
}

export const members: Member[] = [
  {
    name: "Katir - Rifqi Ibrahim",
    nim: "1234567890",
    ig: "kattiirrxml",
    img: a,
    artist: "Avenged Sevenfold",
    song: "Custer - Slipknot",
    quote:
      "Jika tidak bisa menjadi orang baik, maka jangan menjadi orang jahat.",
    gender: "boys",
  },
  {
    name: "Amba",
    nim: "1234567890",
    ig: "ambatataya",
    img: a,
    artist: "Oasis",
    song: "Stand By Me - Oasis",
    quote:
      "If you leave me, will you take me with you? iam tired talkin on my phone.",
    gender: "girls",
  },
  {
    name: "Burhan",
    nim: "1234567890",
    ig: "burhanopq",
    img: a,
    artist: "Oasis",
    song: "Stand By Me - Oasis",
    quote:
      "If you leave me, will you take me with you? iam tired talkin on my phone.",
    gender: "girls",
  },
  {
    name: "Candra",
    nim: "1234567890",
    ig: "candrabc",
    img: a,
    artist: "Oasis",
    song: "Stand By Me - Oasis",
    quote:
      "If you leave me, will you take me with you? iam tired talkin on my phone.",
    gender: "girls",
  },
  {
    name: "Dimas ukin",
    nim: "1234567890",
    ig: "dimastuv",
    img: a,
    artist: "Oasis",
    song: "Stand By Me - Oasis",
    quote:
      "If you leave me, will you take me with you? iam tired talkin on my phone.",
    gender: "girls",
  },
  {
    name: "Erlangga",
    nim: "1234567890",
    ig: "erlangghijkelement",
    img: a,
    artist: "Oasis",
    song: "Stand By Me - Oasis",
    quote:
      "If you leave me, will you take me with you? iam tired talkin on my phone.",
    gender: "girls",
  },
  // Anggota lainnya tetap mengikuti pola yang sama.
];
