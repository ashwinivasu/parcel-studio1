import { PenTool, Code2, Fingerprint, Megaphone } from "lucide-react";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    title: "UI/UX design",
    text: "Interfaces your customers figure out without a manual. We test early and cut what people ignore.",
    icon: PenTool,
    style: "bg-cobalt text-white",
  },
  {
    title: "Web development",
    text: "Fast Next.js sites that are easy for your team to edit and easy for search engines to read.",
    icon: Code2,
    style: "bg-butter text-[#10231c]",
  },
  {
    title: "Branding",
    text: "A name, a logo and a voice that feel like one company, with a short guide so they stay that way.",
    icon: Fingerprint,
    style: "bg-moss text-white",
  },
  {
    title: "Digital marketing",
    text: "Campaigns, email and social with one clear goal each, and a report that says what worked.",
    icon: Megaphone,
    style: "bg-panel text-fg",
  },
];

export const projects = [
  { title: "Oat & Ember Bakery", kind: "Branding", img: "/projects/p1.png", tall: true },
  { title: "Tidewell Banking App", kind: "UI/UX", img: "/projects/p2.png" },
  { title: "Fieldnote Journal", kind: "Web", img: "/projects/book.png" },
  { title: "Kiln Ceramics Shop", kind: "Web", img: "/projects/p4.png" },
  { title: "Northbound Cycling Club", kind: "Marketing", img: "/projects/p6.png", tall: true },
  { title: "Lumen Dental", kind: "Branding", img: "/projects/p5.png" },
];
