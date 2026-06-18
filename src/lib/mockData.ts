export const MOCK_FEATURED_SCREENING = {
  id: "1",
  matchTitle: "Real Madrid vs Bayern Munich",
  competition: "UEFA Champions League",
  date: "15 April",
  time: "11:30 PM",
  venueName: "Dave & Buster's",
  address: "Infiniti Mall, Andheri West",
  mapsUrl: "#",
  rsvpUrl: "#",
  posterUrl: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=1470&auto=format&fit=crop",
  description: "Join Mumbai Madridistas for a massive UCL night with chants, flags, and full matchday energy.",
  status: "Upcoming",
};

export const MOCK_SCREENINGS = [
  MOCK_FEATURED_SCREENING,
  {
    id: "2",
    matchTitle: "Real Madrid vs Barcelona",
    competition: "La Liga",
    date: "21 April",
    time: "12:30 AM",
    venueName: "The Irish House",
    address: "Lower Parel",
    mapsUrl: "#",
    rsvpUrl: "#",
    posterUrl: "https://images.unsplash.com/photo-1518605368461-1e12dce3bc22?q=80&w=1470&auto=format&fit=crop",
    description: "El Clásico screening. Huge turnout expected. Register early.",
    status: "Upcoming",
  },
  {
    id: "3",
    matchTitle: "Real Madrid vs Athletic Club",
    competition: "La Liga",
    date: "31 March",
    time: "1:30 AM",
    venueName: "Dave & Buster's",
    address: "Andheri West",
    mapsUrl: "#",
    rsvpUrl: "#",
    posterUrl: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=1470&auto=format&fit=crop",
    description: "Crucial La Liga fixture.",
    status: "Completed",
  }
];

export const MOCK_ANNOUNCEMENTS = [
  {
    id: "1",
    title: "UCL Screening RSVP Now Open",
    content: "Spots are filling up fast for the semi-final. Register now to secure your entry. We are the official Real Madrid Supporters Club in Mumbai.",
    date: "10 April",
    category: "Screening",
    priority: "Urgent",
    linkLabel: "RSVP Here",
    linkUrl: "#",
    imageUrl: "/images/gallery_1.png",
  },
  {
    id: "2",
    title: "Venue Updated for This Weekend",
    content: "Please note the venue change for the La Liga fixture. We are moving to a larger space to accommodate more fans. One of the biggest supporters clubs in India!",
    date: "8 April",
    category: "Update",
    priority: "Important",
    linkLabel: "View Venue",
    linkUrl: "#",
    imageUrl: "/images/gallery_2.png",
  },
];

export const MOCK_GALLERY = [
  {
    id: "1",
    title: "El Clásico Celebrations",
    eventName: "Real Madrid vs Barcelona",
    category: "Celebration",
    imageUrl: "https://images.unsplash.com/photo-1614632537190-23e4146777db?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "UCL Final Tifo",
    eventName: "UCL Final 2024",
    category: "Tifo",
    imageUrl: "https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Matchday Energy",
    eventName: "Derby Madrileño",
    category: "Screening",
    imageUrl: "https://images.unsplash.com/photo-1518605368461-1e12dce3bc22?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Community Meetup",
    eventName: "Anniversary Turf Session",
    category: "Football",
    imageUrl: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1400&auto=format&fit=crop",
  },
];
