
export type EventType = {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
  location: string;
  isPast: boolean;
  category: 'academic' | 'cultural' | 'sports' | 'workshop';
};

export type User = {
  id: string;
  email: string;
  name: string;
};
