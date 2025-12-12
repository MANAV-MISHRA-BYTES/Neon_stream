import { Movie } from './types';

export const GENRES = ["All", "Action", "Sci-Fi", "Drama", "Thriller", "Comedy", "Horror", "Adventure", "Romance", "Mystery", "Fantasy", "Animation"];
export const TIMELINES = ["All", "2020s", "2010s", "2000s", "1990s", "1980s", "1970s"];
export const LANGUAGES = ["All", "English", "Korean", "Spanish", "Japanese", "French", "Hindi", "German"];

export const MOCK_MOVIES: Movie[] = [
  {
    id: 1,
    title: "Neon Horizon",
    poster: "https://images.unsplash.com/photo-1535406208535-1429839cfd13?auto=format&fit=crop&q=80&w=600",
    description: "In a cyberpunk future, a lone hacker discovers a conspiracy that threatens the digital fabric of reality.",
    cast: ["Keanu Reeves", "Ana de Armas"],
    rating: 4.8,
    year: 2024,
    genre: ["Sci-Fi", "Action"],
    language: "English"
  },
  {
    id: 2,
    title: "The Silent Ocean",
    poster: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&q=80&w=600",
    description: "A deep-sea exploration goes wrong when the crew encounters an ancient civilization.",
    cast: ["Jason Statham", "Emily Blunt"],
    rating: 3.5,
    year: 2018,
    genre: ["Thriller", "Adventure"],
    language: "English"
  },
  {
    id: 3,
    title: "Seoul Nights",
    poster: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=600",
    description: "A gritty crime drama set in the rainy backstreets of Seoul.",
    cast: ["Song Kang-ho", "Bae Doona"],
    rating: 4.9,
    year: 2019,
    genre: ["Drama", "Thriller"],
    language: "Korean"
  },
  {
    id: 4,
    title: "Velocity",
    poster: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=600",
    description: "A retired racer is forced back onto the track to save his family.",
    cast: ["Vin Diesel", "Michelle Rodriguez"],
    rating: 2.8,
    year: 2005,
    genre: ["Action"],
    language: "English"
  },
  {
    id: 5,
    title: "Laughing Matter",
    poster: "https://images.unsplash.com/photo-1509281373149-e957c629640d?auto=format&fit=crop&q=80&w=600",
    description: "A struggling comedian accidentally becomes the president's speechwriter.",
    cast: ["Steve Carell", "Tina Fey"],
    rating: 4.2,
    year: 2012,
    genre: ["Comedy"],
    language: "English"
  },
  {
    id: 6,
    title: "The Manor",
    poster: "https://images.unsplash.com/photo-1505576391880-b3f9d713dc4f?auto=format&fit=crop&q=80&w=600",
    description: "A family inherits an old estate, but the previous owners never really left.",
    cast: ["Toni Collette", "Patrick Wilson"],
    rating: 3.9,
    year: 2021,
    genre: ["Horror"],
    language: "English"
  },
  {
    id: 7,
    title: "El Amor Perdido",
    poster: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=600",
    description: "Two lovers separated by time find a way to communicate through letters.",
    cast: ["Penélope Cruz", "Javier Bardem"],
    rating: 4.5,
    year: 2008,
    genre: ["Romance", "Drama"],
    language: "Spanish"
  },
  {
    id: 8,
    title: "Cyber City 2099",
    poster: "https://images.unsplash.com/photo-1515630278258-407f66498911?auto=format&fit=crop&q=80&w=600",
    description: "Robots have rights, and one detective must solve the first murder committed by an AI.",
    cast: ["Ryan Gosling", "Scarlett Johansson"],
    rating: 4.7,
    year: 2023,
    genre: ["Sci-Fi", "Mystery"],
    language: "English"
  },
  {
    id: 9,
    title: "Samurai's Last Stand",
    poster: "https://images.unsplash.com/photo-1514539079130-25950c84965d?auto=format&fit=crop&q=80&w=600",
    description: "An aging warrior defends his village from bandits one last time.",
    cast: ["Ken Watanabe", "Hiroyuki Sanada"],
    rating: 4.6,
    year: 2003,
    genre: ["Action", "Drama"],
    language: "Japanese"
  },
  {
    id: 10,
    title: "Interstellar Drift",
    poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600",
    description: "Lost in space, a pilot must navigate a black hole to return home.",
    cast: ["Matthew McConaughey", "Anne Hathaway"],
    rating: 4.8,
    year: 2014,
    genre: ["Sci-Fi", "Adventure"],
    language: "English"
  },
  {
    id: 11,
    title: "Paris Blues",
    poster: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600",
    description: "A jazz musician in Paris falls for a mysterious stranger.",
    cast: ["Omar Sy", "Marion Cotillard"],
    rating: 4.0,
    year: 2016,
    genre: ["Drama", "Romance"],
    language: "French"
  },
  {
    id: 12,
    title: "Retrograde",
    poster: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600",
    description: "A group of teenagers in the 80s discover a portal in their arcade.",
    cast: ["Finn Wolfhard", "Millie Bobby Brown"],
    rating: 3.7,
    year: 1989,
    genre: ["Sci-Fi", "Adventure"],
    language: "English"
  },
  {
    id: 13,
    title: "The Heist",
    poster: "https://images.unsplash.com/photo-1563384232-a54440c83d65?auto=format&fit=crop&q=80&w=600",
    description: "The perfect bank robbery, until one member gets greedy.",
    cast: ["Robert De Niro", "Al Pacino"],
    rating: 4.4,
    year: 1995,
    genre: ["Action", "Thriller"],
    language: "English"
  },
  {
    id: 14,
    title: "Ghost Protocol",
    poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e63?auto=format&fit=crop&q=80&w=600",
    description: "Espionage at its finest. Trust no one.",
    cast: ["Tom Cruise", "Jeremy Renner"],
    rating: 4.1,
    year: 2011,
    genre: ["Action", "Thriller"],
    language: "English"
  },
  {
    id: 15,
    title: "Project Alpha",
    poster: "https://images.unsplash.com/photo-1531297461136-82lw8?auto=format&fit=crop&q=80&w=600",
    description: "Genetic modification creates super soldiers, but at what cost?",
    cast: ["Chris Evans", "Sebastian Stan"],
    rating: 3.2,
    year: 2022,
    genre: ["Sci-Fi", "Action"],
    language: "English"
  },
  {
    id: 16,
    title: "Whispers in the Dark",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=600",
    description: "A blind woman suspects her neighbor is a serial killer.",
    cast: ["Audrey Hepburn", "Alan Arkin"],
    rating: 4.3,
    year: 1967,
    genre: ["Thriller", "Drama"],
    language: "English"
  },
  {
    id: 17,
    title: "Neon Genesis",
    poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=600",
    description: "Giant bio-machines battle monsters in a post-apocalyptic Tokyo.",
    cast: ["Megumi Ogata", "Kotono Mitsuishi"],
    rating: 4.8,
    year: 1997,
    genre: ["Sci-Fi", "Anime"],
    language: "Japanese"
  },
  {
    id: 18,
    title: "Inception",
    poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
    rating: 4.8,
    year: 2010,
    genre: ["Sci-Fi", "Action", "Thriller"],
    language: "English"
  },
  {
    id: 19,
    title: "Parasite",
    poster: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?auto=format&fit=crop&q=80&w=600",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    cast: ["Song Kang-ho", "Lee Sun-kyun"],
    rating: 4.9,
    year: 2019,
    genre: ["Drama", "Thriller"],
    language: "Korean"
  },
  {
    id: 20,
    title: "The Dark Knight",
    poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e63?auto=format&fit=crop&q=80&w=600",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    cast: ["Christian Bale", "Heath Ledger"],
    rating: 5.0,
    year: 2008,
    genre: ["Action", "Thriller"],
    language: "English"
  },
  {
    id: 21,
    title: "Spirited Away",
    poster: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=600",
    description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
    cast: ["Rumi Hiiragi", "Miyu Irino"],
    rating: 4.9,
    year: 2001,
    genre: ["Animation", "Adventure", "Fantasy"],
    language: "Japanese"
  },
  {
    id: 22,
    title: "Dune: Part Two",
    poster: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=600",
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    cast: ["Timothée Chalamet", "Zendaya"],
    rating: 4.7,
    year: 2024,
    genre: ["Sci-Fi", "Adventure"],
    language: "English"
  },
  {
    id: 23,
    title: "Everything Everywhere All At Once",
    poster: "https://images.unsplash.com/photo-1535406208535-1429839cfd13?auto=format&fit=crop&q=80&w=600",
    description: "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save the existence by exploring other universes and connecting with the lives she could have led.",
    cast: ["Michelle Yeoh", "Ke Huy Quan"],
    rating: 4.6,
    year: 2022,
    genre: ["Sci-Fi", "Adventure", "Comedy"],
    language: "English"
  },
  {
    id: 24,
    title: "Oldboy",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=600",
    description: "After being kidnapped and imprisoned for fifteen years, Oh Dae-Su is released, only to find that he must find his captor in five days.",
    cast: ["Choi Min-sik", "Yoo Ji-tae"],
    rating: 4.8,
    year: 2003,
    genre: ["Action", "Drama", "Mystery"],
    language: "Korean"
  },
  {
    id: 25,
    title: "Amélie",
    poster: "https://images.unsplash.com/photo-1493804714600-6edb1cd937f7?auto=format&fit=crop&q=80&w=600",
    description: "Amélie is an innocent and naive girl in Paris with her own sense of justice. She decides to help those around her and, along the way, discovers love.",
    cast: ["Audrey Tautou", "Mathieu Kassovitz"],
    rating: 4.5,
    year: 2001,
    genre: ["Comedy", "Romance"],
    language: "French"
  },
  {
    id: 26,
    title: "Pan's Labyrinth",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=600",
    description: "In the Falangist Spain of 1944, the bookish young stepdaughter of a sadistic army officer escapes into an eerie but captivating fantasy world.",
    cast: ["Ivana Baquero", "Ariadna Gil"],
    rating: 4.7,
    year: 2006,
    genre: ["Fantasy", "Drama", "War"],
    language: "Spanish"
  },
  {
    id: 27,
    title: "The Matrix",
    poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600",
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    cast: ["Keanu Reeves", "Laurence Fishburne"],
    rating: 4.9,
    year: 1999,
    genre: ["Sci-Fi", "Action"],
    language: "English"
  },
  {
    id: 28,
    title: "Seven Samurai",
    poster: "https://images.unsplash.com/photo-1533929736472-594e45db615e?auto=format&fit=crop&q=80&w=600",
    description: "Farmers from a village exploited by bandits hire a veteran samurai for protection, who gathers six others to join him.",
    cast: ["Toshiro Mifune", "Takashi Shimura"],
    rating: 4.9,
    year: 1954,
    genre: ["Action", "Drama"],
    language: "Japanese"
  },
  {
    id: 29,
    title: "Dark",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600",
    description: "A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families.",
    cast: ["Louis Hofmann", "Karoline Eichhorn"],
    rating: 4.7,
    year: 2017,
    genre: ["Sci-Fi", "Thriller", "Mystery"],
    language: "German"
  },
  {
    id: 30,
    title: "3 Idiots",
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=600",
    description: "Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently.",
    cast: ["Aamir Khan", "Madhavan"],
    rating: 4.8,
    year: 2009,
    genre: ["Comedy", "Drama"],
    language: "Hindi"
  }
];
