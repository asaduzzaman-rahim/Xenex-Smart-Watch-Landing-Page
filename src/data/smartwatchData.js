import watchHeroVideo from "../Video/Smart Watch Xen Lite Black.mp4";
import watchDetailVideo from "../Video/Smart Watch Xen Lite Black 2.mp4";
import watchLifestyleVideo from "../Video/Smart Watch Xen Lite Black 4.mp4";
import watchPoster from "../../Image/smart watch.png";
import logo from "../../Image/Logo.png";

export const smartwatch = {
  name: "Xenex Smartwatch",
  productName: "Xen Lite Black",
  hero: {
    headline: ["Calls.", "Health.", "Sport."],
    description:
      "Take calls from your wrist, track heart rate and SpO₂ all day, and train with 100+ sports modes on a 2.01-inch HD display.",
    primaryCta: "See What's Inside",
    secondaryCta: "Explore Features",
  },
  overview:
    "A clean, practical design brings the Xenex smartwatch into your everyday routine.",
  highlights: [
    { value: "2.01″", label: "HD touch display" },
    { value: "100+", label: "Sports modes" },
    { value: "IP68", label: "Water resistance" },
  ],
  lifestyle: {
    eyebrow: "Made for your everyday",
    title: "One watch. More ways to move.",
    description:
      "Stay connected, keep an eye on your wellness, and make every workout count with Xen Lite Black.",
    cta: "Explore the features",
  },
  finalCta: {
    eyebrow: "Meet your everyday smartwatch",
    title: "Ready when you are.",
    description:
      "Calls, health tracking, and sports modes—all in one practical design.",
    button: "Back to the beginning",
  },
};

export const smartwatchLogo = logo;

export const navigationLinks = [
  { label: "Home", href: "#top" },
  { label: "Product Overview", href: "#overview" },
  { label: "Product Features", href: "#features" },
  { label: "Specifications", href: "#specifications" },
  { label: "Lifestyle", href: "#lifestyle" },
];

export const featureGroups = [
  {
    title: "Display",
    items: [
      {
        title: '2.01" Ultra-Large HD Display',
        description:
          "Enjoy a bright, clear viewing experience on a spacious screen.",
      },
    ],
  },
  {
    title: "Connectivity",
    items: [
      {
        title: "True Sync Pairing",
        description: "Quick pairing with lower power consumption.",
      },
      {
        title: "Android & iOS Compatible",
        description: "Works with both major mobile platforms.",
      },
    ],
  },
  {
    title: "Calls & voice",
    items: [
      {
        title: "Bluetooth Calling",
        description:
          "Make and receive calls directly from your smartwatch. Stay connected on the go.",
      },
      {
        title: "AI Voice Assistant",
        description: "Access supported voice assistant features conveniently.",
      },
    ],
  },
  {
    title: "Health & sports",
    items: [
      {
        title: "Health Monitoring",
        description:
          "Track heart rate and SpO₂ throughout the day. Keep track of your wellness.",
      },
      {
        title: "100+ Sports Modes",
        description:
          "Track a wide range of workouts and activities. Train smarter every day.",
      },
    ],
  },
  {
    title: "Durability",
    items: [
      {
        title: "IP68 Water & Dust Resistance",
        description:
          "Designed to handle everyday exposure to water and dust.",
      },
    ],
  },
  {
    title: "Power",
    items: [
      {
        title: "300mAh Battery",
        description: "Designed for reliable everyday use.",
      },
    ],
  },
];

export const productFeatureHighlights = [
  {
    icon: "display",
    title: '2.01" HD Large Display',
    description: featureGroups[0].items[0].description,
  },
  {
    icon: "battery",
    title: "300mAh Battery",
    description: featureGroups[5].items[0].description,
  },
  {
    icon: "calling",
    title: "Bluetooth Calling",
    description: featureGroups[2].items[0].description,
  },
  {
    icon: "health",
    title: "Health Monitoring",
    description: featureGroups[3].items[0].description,
  },
  {
    icon: "water",
    title: "IP68 Water & Dust Resistance",
    description: featureGroups[4].items[0].description,
  },
  {
    icon: "sport",
    title: "100+ Sports Modes",
    description: featureGroups[3].items[1].description,
  },
];

export const specifications = [
  ["Display", '2.01" Ultra-Large HD Touch Screen'],
  ["Bluetooth Calling", "Supported"],
  ["Battery Capacity", "300mAh"],
  ["Water Resistance", "IP68 Rated"],
  ["Compatibility", "Android & iOS"],
  ["Sports Modes", "100+"],
  ["Health Monitoring", "Heart Rate & SpO₂"],
  ["Pairing", "True Sync Quick Pairing"],
  ["Voice Assistant", "AI Voice Assistant"],
  ["Calling", "Hands-Free Phone Calls"],
];

export const productVideoSections = {
  design: {
    id: "product-design",
    eyebrow: "01 / Designed for every day",
    title: "A closer look at Xen Lite Black.",
    description:
      "A bold, practical smartwatch designed to fit into your everyday routine.",
    alt: "Xenex Xen Lite Black smartwatch product design video",
    src: watchHeroVideo,
  },
  details: {
    id: "watch-details",
    eyebrow: "02 / Details that matter",
    title: "A closer look at the watch.",
    description:
      "See the Xen Lite Black from a different angle in this product showcase.",
    alt: "Xenex Xen Lite Black smartwatch detail video",
    src: watchDetailVideo,
  },
  calling: {
    eyebrow: "Stay connected",
    title: "Take your calls with you.",
    description:
      "Bluetooth calling helps you stay connected without reaching for your phone.",
    highlights: ["Bluetooth Calling", "Long Battery Life", "Stylish Design"],
  },
};

export const smartwatchMedia = {
  productPoster: watchPoster,
  heroBackground: watchDetailVideo,
  lifestyleBackground: watchLifestyleVideo,
};