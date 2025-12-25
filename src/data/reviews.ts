export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  time: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Wade Warren",
    rating: 5,
    comment:
      "The item is very good, my son likes it very much and plays every day.",
    time: "6 days ago",
  },
  {
    id: 2,
    name: "Guy Hawkins",
    rating: 4,
    comment:
      "The seller is very fast in sending packet, I just bought it and the item arrived in just 1 day!",
    time: "1 week ago",
  },
  {
    id: 3,
    name: "Robert Fox",
    rating: 5,
    comment:
      "I just bought it and the stuff is really good! I highly recommend it!",
    time: "2 weeks ago",
  },
    {
    id: 3,
    name: "Guy Hawkins",
    rating: 4,
    comment:
      "The seller is very fast in sending packet, I just bought it and the item arrived in just 1 day!",
    time: "1 week ago",
  },
   {
    id: 4,
    name: "Wade Warren",
    rating: 5,
    comment:
      "The item is very good, my son likes it very much and plays every day.",
    time: "6 days ago",
  },
];
