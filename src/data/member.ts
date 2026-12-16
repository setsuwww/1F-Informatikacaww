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
    name: "Arsyl Adzim",
    nim: "000000000000",
    ig: "arsyladzim",
    img: a,
    artist: "Avenged Sevenfold",
    song: "Custer - Slipknot",
    quote:
      "Jika tidak bisa menjadi orang baik, maka jangan menjadi orang jahat.",
    gender: "boys",
  },
  {
    name: "Eurico Daru Lumintang",
    nim: "000000000000",
    ig: "eurico",
    img: a,
    artist: "Avenged Sevenfold",
    song: "Custer - Slipknot",
    quote:
      "Jika tidak bisa menjadi orang baik, maka jangan menjadi orang jahat.",
    gender: "boys",
  },
  {
    name: "Eva Nurrohmah",
    nim: "000000000000",
    ig: "nyvraxn_",
    img: a,
    artist: "Avenged Sevenfold",
    song: "Custer - Slipknot",
    quote:
      "Jika tidak bisa menjadi orang baik, maka jangan menjadi orang jahat.",
    gender: "girls",
  },
  {
    name: "Fariz Djohar (Oppa Ambon)",
    nim: "000000000000",
    ig: "djo_haru",
    img: a,
    artist: "Mild High Club",
    song: "Homage",
    quote: "Try or never.",
    gender: "boys",
  },
  {
    name: "Fauzan Akmal (Pria Misterius)",
    nim: "000000000000",
    ig: "f.mal12_",
    img: a,
    artist: "Billie Eilish",
    song: "Runaway",
    quote: "Big thinking will be start from small thinking.",
    gender: "boys",
  },
  {
    name: "Fatimah Azzahra",
    nim: "000000000000",
    ig: "fatimahazzahra",
    img: a,
    artist: "Avenged Sevenfold",
    song: "Custer - Slipknot",
    quote:
      "Jika tidak bisa menjadi orang baik, maka jangan menjadi orang jahat.",
    gender: "girls",
  },
  {
    name: "Mukholil Damar Annashr",
    nim: "000000000000",
    ig: "da_m4rr",
    img: a,
    artist: "Katir",
    song: "All Role",
    quote:
      "jalanin  aja dulu, make a move",
    gender: "boys",
  },
  {
    name: "Muhammad Fais Maulana (Pais/Mamad)",
    nim: "000000000000",
    ig: "mhmmdfaiz14_",
    img: a,
    artist: "Raditya Dika",
    song: "Nenekku Pahlawanku - Wali",
    quote:
      "I wasn't born to have everything figured out. I was born to learn, adapt, build, and become.",
    gender: "boys",
  },
  {
    name: "Muhammad Affan",
    nim: "000000000000",
    ig: "muhammadaffan87",
    img: a,
    artist: "Avenged Sevenfold",
    song: "Custer - Slipknot",
    quote:
      "Jika tidak bisa menjadi orang baik, maka jangan menjadi orang jahat.",
    gender: "boys",
  },
  {
    name: "Nadhif Yoga Ramadhan",
    nim: "000000000000",
    ig: "nadif.y.ramadhan",
    img: a,
    artist: "Avenged Sevenfold",
    song: "Custer - Slipknot",
    quote:
      "Jika tidak bisa menjadi orang baik, maka jangan menjadi orang jahat.",
    gender: "boys",
  },
  {
    name: "Prabu Revan",
    nim: "000000000000",
    ig: "prabu.revan",
    img: a,
    artist: "Windah Basudara",
    song: "Helene - My Chemecal Rommance",
    quote:
      "Carpe Diam.",
    gender: "boys",
  },
  {
    name: "Paksi Jatayu Trisna Narendra (Archie)",
    nim: "000000000000",
    ig: "paksijatayu_",
    img: a,
    artist: "Aliando Syarief",
    song: "Shape of My Heart",
    quote: "Buat apa sarjana kalo tidak ada makan!",
    gender: "boys",
  },
  {
    name: "Katir - Rifqi Ibrahim",
    nim: "000000000000",
    ig: "kattiirrxml",
    img: a,
    artist: "Avenged Sevenfold",
    song: "Custer - Slipknot",
    quote:
      "Jika tidak bisa menjadi orang baik, maka jangan menjadi orang jahat.",
    gender: "boys",
  },
  {
    name: "Syalwa Nabila Raihan",
    nim: "000000000000",
    ig: "syalwaanr",
    img: a,
    artist: "Avenged Sevenfold",
    song: "Custer - Slipknot",
    quote:
      "Jika tidak bisa menjadi orang baik, maka jangan menjadi orang jahat.",
    gender: "girls",
  },
  {
    name: "Ubaedillah Faqih (Ubed)",
    nim: "000000000000",
    ig: "Jd.edo_",
    img: a,
    artist: "YoRi",
    song: "Random",
    quote:
      "Pernah savage tapi gagal victory, pernah mencintai tapi gagal memiliki ADIOS-",
    gender: "boys",
  },
];
