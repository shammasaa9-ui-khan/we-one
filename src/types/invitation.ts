export interface InvitationAssets {
  doorImage: string;
  cardBackgroundImage: string;
}

export interface Speaker {
  id: string;
  session: string;
  name: string;
  role: string;
  photoUrl?: string;
  photoPosition?: string;
}

export interface InvitationContent {
  brandTitle: string;
  tagline: string;
  openPrompt: string;
  closePrompt: string;
  heading: string;
  subheading: string;
  description: string;
  speakersHeading: string;
  speakers: Speaker[];
  eventDetailsHeading: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  mapsQuery: string;
  finalInvitationLine1: string;
  finalInvitationLine2: string;
  footerBrand: string;
  socialHandle: string;
  instagramUrl: string;
  facebookUrl: string;
  assets: InvitationAssets;
}
