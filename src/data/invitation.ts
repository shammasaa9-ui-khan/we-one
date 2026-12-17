import type { InvitationContent } from "@/types/invitation";

export const invitationData: InvitationContent = {
  brandTitle: "WE ONE",
  tagline: "LET HER SHINE",
  openPrompt: "Tap to Open",
  closePrompt: "SEABRAND AI",
  heading: "CORDIALLY INVITES YOU",
  subheading: "A DAY OF INSPIRATION, MOTIVATION & EMPOWERMENT PROGRAM",
  description:
    "An inspiring gathering dedicated to personal growth, positive thinking, women's empowerment and social responsibility.",
  speakersHeading: "MEET OUR SPEAKERS",
  speakers: [
    {
      id: "speaker-01",
      session: "MORNING SESSION",
      name: "JOSEPH ANNAMKUTTY JOSE",
      role: "Writer and Motivational Speaker.",
      photoUrl: "/images/speakers/joseph.webp",
      photoPosition: "object-[28%_15%]",
    },
    {
      id: "speaker-02",
      session: "AFTERNOON SESSION",
      name: "AFLAH BIN MOHAMMED",
      role: "Entrepreneur, Psychologist, & Life Coach.",
      photoUrl: "/images/speakers/aflah.webp",
    },
  ],
  eventDetailsHeading: "EVENT DETAILS",
  date: "09 JAN, 2027",
  time: "9:30 AM – 4:30 PM",
  venue: "ROOH HAYATHI",
  address:
    "Almas Parking Road, Next to Dr. Bee Factory, Kottakkal, Malappuram, Kerala.",
  mapsQuery:
    "https://www.google.com/maps/search/?api=1&query=ROOH+HAYATHI+Almas+Parking+Road+Kottakkal+Malappuram+Kerala",
  finalInvitationLine1: "We look forward to welcoming you!",
  finalInvitationLine2:
    "Your presence will make this occasion more special & meaningful.",
  footerBrand: "WE ONE – LET HER SHINE",
  socialHandle: "IG | FB: weoneindiaofficial",
  instagramUrl: "https://www.instagram.com/weoneindiaofficial/",
  facebookUrl: "https://www.facebook.com/weoneindiaofficial/",
  assets: {
    doorImage: "/images/decorations/doors-v2.webp",
    cardBackgroundImage: "/images/invitation/card-bg.webp",
  },
};
