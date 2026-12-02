import artGalleryPhoto from "@/assets/categories/art-gallery.jpg";
import communityArtPhoto from "@/assets/categories/community-art.jpg";
import footballActionPhoto from "@/assets/categories/football-action.jpg";
import footballTeamPhoto from "@/assets/categories/football-team.jpg";
import harareStreetFoodPhoto from "@/assets/harare-street-food.avif";
import heroHikersPhoto from "@/assets/hero-hikers.jpeg";
import highlandersPhoto from "@/assets/categories/highlanders.jpg";
import nightlifePhoto from "@/assets/categories/nightlife-crowd.jpg";
import victoriaFallsPhoto from "@/assets/categories/victoria-falls.jpg";
import foodAsset from "@/assets/real-food.jpg.asset.json";
import kuntaAsset from "@/assets/winky-d-spirit-of-kunta.mp3.asset.json";
import mukudzeyiAsset from "@/assets/jah-prayzah-ndini-mukudzeyi.mp3.asset.json";

// User-provided category photography; see photo-sources.md.
const concert = nightlifePhoto;
const football = highlandersPhoto;
const festival = victoriaFallsPhoto;
const nightlife = nightlifePhoto;
const food = foodAsset.url;

export const images = { concert, football, festival, nightlife, food, hero: heroHikersPhoto };

export type ZimEvent = {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price: string;
  organizer: string;
  category: string;
  ticketsLeft: number;
  attendees: number;
  image: string;
  isLocalDraft?: boolean;
};

export const cities = [
  "Harare",
  "Bulawayo",
  "Gweru",
  "Mutare",
  "Masvingo",
  "Victoria Falls",
  "Chinhoyi",
  "Kwekwe",
  "Kadoma",
  "Hwange",
  "Bindura",
  "Marondera",
];

export const categories = [
  "Concerts",
  "Festivals",
  "Sports",
  "Nightlife",
  "Comedy Shows",
  "Food Festivals",
  "Art Exhibitions",
  "Conferences",
  "Fashion Shows",
  "Church Events",
  "Business Events",
  "Car Meets",
  "Family Events",
  "University Events",
  "Community Events",
];

export const categoryImages: Record<string, string> = {
  Concerts: concert,
  Festivals: festival,
  Sports: footballActionPhoto,
  Nightlife: nightlife,
  "Art Exhibitions": artGalleryPhoto,
  "University Events": communityArtPhoto,
  "Community Events": communityArtPhoto,
};

export const events: ZimEvent[] = [
  {
    id: "jah-prayzah-live",
    name: "Jah Prayzah Live in Concert",
    description:
      "An unforgettable night of music and celebration with Zimbabwe's biggest live band. One People. One Stage.",
    date: "Sun, 3 Aug",
    time: "18:00",
    venue: "Harare Gardens",
    city: "Harare",
    price: "$10",
    organizer: "Military Touch Movement",
    category: "Concerts",
    ticketsLeft: 340,
    attendees: 1200,
    image: concert,
  },
  {
    id: "castle-lager-premier",
    name: "Castle Lager Premier Soccer League",
    description: "Matchday fever at the National Sports Stadium as the title race heats up.",
    date: "Tue, 5 Aug",
    time: "15:00",
    venue: "National Sports Stadium",
    city: "Harare",
    price: "Free",
    organizer: "PSL Zimbabwe",
    category: "Sports",
    ticketsLeft: 5000,
    attendees: 2400,
    image: football,
  },
  {
    id: "vic-falls-carnival",
    name: "Vic Falls Carnival 2025",
    description:
      "Three days of music, culture and adventure on the edge of the Smoke That Thunders.",
    date: "Fri, 6 Aug",
    time: "10:00",
    venue: "Elephant Hills Grounds",
    city: "Victoria Falls",
    price: "$15",
    organizer: "Carnival Africa",
    category: "Festivals",
    ticketsLeft: 780,
    attendees: 980,
    image: festival,
  },
  {
    id: "amapiano-nights",
    name: "Amapiano Nights",
    description: "The city's loudest log drum session with resident DJs and surprise guests.",
    date: "Sat, 8 Aug",
    time: "21:00",
    venue: "Club 263",
    city: "Harare",
    price: "$5",
    organizer: "263 Nightlife Co.",
    category: "Nightlife",
    ticketsLeft: 120,
    attendees: 1100,
    image: nightlife,
  },
  {
    id: "bulawayo-arts-festival",
    name: "Bulawayo Arts Festival",
    description: "Theatre, poetry, visual art and live sets celebrating the city of kings.",
    date: "Sun, 9 Aug",
    time: "11:00",
    venue: "The Large City Hall",
    city: "Bulawayo",
    price: "$8",
    organizer: "BAF Trust",
    category: "Festivals",
    ticketsLeft: 410,
    attendees: 760,
    image: artGalleryPhoto,
  },
  {
    id: "harare-food-market",
    name: "Harare Street Food Market",
    description: "Pop-up kitchens, braai masters and craft drinks under the string lights.",
    date: "Sat, 15 Aug",
    time: "12:00",
    venue: "Sam Levy's Village",
    city: "Harare",
    price: "$3",
    organizer: "Taste ZW",
    category: "Food Festivals",
    ticketsLeft: 620,
    attendees: 540,
    image: harareStreetFoodPhoto,
  },
  {
    id: "mutare-comedy-night",
    name: "Mutare Comedy Night",
    description: "Zimbabwe's sharpest stand-ups take over the eastern highlands.",
    date: "Fri, 22 Aug",
    time: "19:30",
    venue: "Courtauld Theatre",
    city: "Mutare",
    price: "$6",
    organizer: "Simuka Comedy",
    category: "Comedy Shows",
    ticketsLeft: 95,
    attendees: 310,
    image: concert,
  },
  {
    id: "gweru-rooftop-sundowner",
    name: "Gweru Rooftop Sundowner",
    description: "Deep house, cocktails and skyline views every last Saturday.",
    date: "Sat, 30 Aug",
    time: "17:00",
    venue: "Midlands Rooftop",
    city: "Gweru",
    price: "$12",
    organizer: "Sundowner Society",
    category: "Nightlife",
    ticketsLeft: 60,
    attendees: 220,
    image: nightlife,
  },
];

export type Song = { rank: number; title: string; artist: string; length: string; audio?: string };

export const songs: Song[] = [
  {
    rank: 1,
    title: "Ndini Mukudzeyi",
    artist: "Jah Prayzah",
    length: "4:15",
    audio: mukudzeyiAsset.url,
  },
  { rank: 2, title: "Spirit Of Kunta", artist: "Winky D", length: "4:02", audio: kuntaAsset.url },
  { rank: 3, title: "Pasi Pano", artist: "Holy Ten", length: "3:50" },
  { rank: 4, title: "Good Life", artist: "Sha Sha", length: "3:28" },
  { rank: 5, title: "Mdhara Vachauya", artist: "MaE", length: "4:10" },
  { rank: 6, title: "Chidzoka", artist: "Nutty O", length: "3:44" },
];

export type Artist = { name: string; genre: string; spotifyId: string };

export const artists = [
  { name: "Jah Prayzah", genre: "Afro-fusion", spotifyId: "13JLy7UFJgqRypeQGbucP3" },
  { name: "Winky D", genre: "Dancehall", spotifyId: "2zFOy7V1b9u32uHLQ9fGni" },
  { name: "Holy Ten", genre: "Hip-Hop", spotifyId: "16b7bAZHyztoAwENn1CRiE" },
  { name: "Sha Sha", genre: "Amapiano", spotifyId: "1ZGasEoTvtlDWMYNztokOa" },
  { name: "Nutty O", genre: "Dancehall", spotifyId: "5jlSoSAE0CJ8YdsA1SrUaB" },
  { name: "Freeman HKD", genre: "Dancehall", spotifyId: "3hcqjkLuOnKLkjUPvLZEdv" },
];

export const trending = [
  {
    title: "New Music Friday",
    blurb: "Top songs dropping across Zimbabwe this week",
    metric: "182K plays",
    tag: "Music",
    image: concert,
  },
  {
    title: "Zim Football Highlights",
    blurb: "Warriors squad announcement and weekend results",
    metric: "94K views",
    tag: "Sports",
    image: footballTeamPhoto,
  },
  {
    title: "Weekend Hotspots",
    blurb: "Where Harare and Bulawayo are heading after dark",
    metric: "61K saves",
    tag: "Nightlife",
    image: nightlife,
  },
  {
    title: "Carnival Fashion Trends",
    blurb: "The looks defining festival season in Vic Falls",
    metric: "48K shares",
    tag: "Lifestyle",
    image: festival,
  },
  {
    title: "Braai Culture Rising",
    blurb: "Pop-up kitchens turning into weekend institutions",
    metric: "33K reactions",
    tag: "Food",
    image: food,
  },
  {
    title: "Viral Videos Zimbabwe",
    blurb: "The clips everyone is reposting right now",
    metric: "220K views",
    tag: "Viral",
    image: concert,
  },
];

export const fixtures = [
  {
    home: "Highlanders FC",
    away: "Dynamos FC",
    date: "Sun, 3 Aug",
    time: "15:00",
    venue: "National Sports Stadium",
    competition: "Castle Lager PSL",
  },
  {
    home: "Chicken Inn FC",
    away: "FC Platinum",
    date: "Sun, 3 Aug",
    time: "15:00",
    venue: "Luveve Stadium",
    competition: "Castle Lager PSL",
  },
  {
    home: "Caps United",
    away: "Ngezi Platinum",
    date: "Mon, 4 Aug",
    time: "15:00",
    venue: "Barbourfields Stadium",
    competition: "Castle Lager PSL",
  },
  {
    home: "Zimbabwe Warriors",
    away: "Zambia",
    date: "Sat, 16 Aug",
    time: "18:00",
    venue: "National Sports Stadium",
    competition: "COSAFA Friendly",
  },
];
