/**
 * Editable site content: links, features, steps, pricing plans and FAQ.
 * Change text, prices and links here; the page updates itself.
 */
import type { LucideIcon } from "lucide-react";
import {
  CreditCard,
  Gamepad2,
  KeyRound,
  Library,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

/** Placeholder links: replace "#" with your real pages. */
export const links = {
  getStarted: "#pricing",
  facebook: "#",
  discord: "#",
  tiktok: "#",
  youtube: "#",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Games", href: "#games" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export type Feature = { icon: LucideIcon; title: string; text: string };

export const features: Feature[] = [
  {
    icon: Library,
    title: "Huge Game Collection",
    text: "Browse a growing library of big-name titles across every major genre.",
  },
  {
    icon: KeyRound,
    title: "Simple Access",
    text: "A clear, straightforward way to get into the games you want to play.",
  },
  {
    icon: Wrench,
    title: "Easy Setup",
    text: "Step-by-step guidance so you spend less time setting up and more time playing.",
  },
  {
    icon: Users,
    title: "Gaming Community",
    text: "Join other players, share recommendations and get help when you need it.",
  },
];

export type Step = { number: string; icon: LucideIcon; title: string; text: string };

export const steps: Step[] = [
  {
    number: "01",
    icon: CreditCard,
    title: "Choose Your Plan",
    text: "Pick the plan that fits how you play and what you want to spend.",
  },
  {
    number: "02",
    icon: Zap,
    title: "Get Access",
    text: "Receive your access details along with simple setup instructions.",
  },
  {
    number: "03",
    icon: Gamepad2,
    title: "Start Gaming",
    text: "Jump in and start your next adventure.",
  },
];

export type Plan = {
  name: string;
  price: string;
  period: string;
  description: string;
  perks: string[];
  featured: boolean;
  /** Placeholder link: replace with your real checkout or contact link. */
  buyLink: string;
};

/** Placeholder prices and descriptions: edit freely. */
export const plans: Plan[] = [
  {
    name: "Starter",
    price: "$4.99",
    period: "/ month",
    description: "A simple way to try BUDGET PLAY.",
    perks: ["Placeholder perk one", "Placeholder perk two", "Community access"],
    featured: false,
    buyLink: "#",
  },
  {
    name: "Plus",
    price: "$9.99",
    period: "/ month",
    description: "Our most popular plan for regular players.",
    perks: [
      "Everything in Starter",
      "Placeholder perk one",
      "Placeholder perk two",
      "Priority support",
    ],
    featured: true,
    buyLink: "#",
  },
  {
    name: "Ultimate",
    price: "$19.99",
    period: "/ month",
    description: "The full experience for dedicated gamers.",
    perks: [
      "Everything in Plus",
      "Placeholder perk one",
      "Placeholder perk two",
      "Placeholder perk three",
    ],
    featured: false,
    buyLink: "#",
  },
];

export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: "What is BUDGET PLAY?",
    answer:
      "BUDGET PLAY is a gaming brand built to help players discover great games at friendly prices. Replace this answer with your own description.",
  },
  {
    question: "Which games are available?",
    answer:
      "The collection on this page is a showcase. Message us to confirm whether a specific game is currently available.",
  },
  {
    question: "How do I get started?",
    answer:
      "Choose a plan, get your access details, and start gaming. The three steps above walk you through it.",
  },
  {
    question: "How do I pay?",
    answer: "Placeholder answer: list the payment methods you accept here.",
  },
  {
    question: "Where can I get help?",
    answer:
      "Reach us through our social channels linked at the bottom of the page. Placeholder answer: add your support hours here.",
  },
];

export const brand = {
  name: "BUDGET PLAY",
  description:
    "Your next game, your next adventure. BUDGET PLAY helps players discover an incredible collection of games.",
};
