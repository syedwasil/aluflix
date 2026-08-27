export interface CuratedCollection {
  id: number;
  name: string;
  tagline: string;
  gradient: string;
  emoji: string;
  category: string;
}

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  { id: 86311, name: "Marvel Cinematic Universe", tagline: "The Infinity Saga & beyond", gradient: "from-red-600 to-blue-800", emoji: "🦸", category: "Franchise" },
  { id: 10, name: "Star Wars", tagline: "A galaxy far, far away…", gradient: "from-yellow-500 to-blue-900", emoji: "⭐", category: "Franchise" },
  { id: 119, name: "The Lord of the Rings", tagline: "One ring to rule them all", gradient: "from-amber-700 to-green-900", emoji: "💍", category: "Franchise" },
  { id: 1241, name: "Harry Potter", tagline: "The wizarding world awaits", gradient: "from-red-700 to-yellow-600", emoji: "🧙", category: "Franchise" },
  { id: 295, name: "Pirates of the Caribbean", tagline: "Yo ho, yo ho!", gradient: "from-blue-800 to-amber-600", emoji: "🏴‍☠️", category: "Franchise" },
  { id: 528, name: "Terminator", tagline: "I'll be back", gradient: "from-gray-700 to-red-900", emoji: "🤖", category: "Franchise" },
  { id: 85, name: "Indiana Jones", tagline: "Fortune and glory, kid", gradient: "from-amber-600 to-yellow-800", emoji: "🏺", category: "Franchise" },
  { id: 28547, name: "Back to the Future", tagline: "Roads? Where we're going…", gradient: "from-blue-600 to-cyan-400", emoji: "🚗", category: "Franchise" },
  { id: 27205, name: "Rocky & Creed", tagline: "Go the distance", gradient: "from-red-700 to-blue-900", emoji: "🥊", category: "Franchise" },
  { id: 37165, name: "X-Men", tagline: "Mutant and proud", gradient: "from-blue-700 to-red-700", emoji: "🧬", category: "Franchise" },
  { id: 263, name: "The Dark Knight Trilogy", tagline: "Why so serious?", gradient: "from-gray-900 to-gray-600", emoji: "🦇", category: "Franchise" },
  { id: 809, name: "Alien", tagline: "In space no one can hear you scream", gradient: "from-green-900 to-gray-900", emoji: "👽", category: "Franchise" },
  { id: 297379, name: "The Matrix", tagline: "Welcome to the real world", gradient: "from-green-700 to-black", emoji: "💊", category: "Franchise" },
  { id: 18497, name: "The Conjuring Universe", tagline: "Based on true events", gradient: "from-gray-800 to-red-900", emoji: "👻", category: "Franchise" },
  { id: 467124, name: "Jurassic Park", tagline: "Life finds a way", gradient: "from-amber-700 to-green-800", emoji: "🦕", category: "Franchise" },
  { id: 326482, name: "Planet of the Apes", tagline: "Apes together strong", gradient: "from-amber-800 to-green-900", emoji: "🦍", category: "Franchise" },
  { id: 858, name: "Pixar Classics", tagline: "From the heart", gradient: "from-blue-500 to-yellow-500", emoji: "✨", category: "Animation" },
  { id: 863, name: "Toy Story", tagline: "To infinity and beyond!", gradient: "from-blue-500 to-red-500", emoji: "🤠", category: "Animation" },
  { id: 328389, name: "How to Train Your Dragon", tagline: "Let's ride", gradient: "from-blue-600 to-green-600", emoji: "🐉", category: "Animation" },
  { id: 2134, name: "Madagascar", tagline: "Wild and free", gradient: "from-green-500 to-yellow-500", emoji: "🦁", category: "Animation" },
  { id: 9391, name: "Kung Fu Panda", tagline: "Skadoosh!", gradient: "from-red-600 to-yellow-500", emoji: "🐼", category: "Animation" },
  { id: 859, name: "Monsters", tagline: "Put that thing back where it came from", gradient: "from-green-500 to-purple-500", emoji: "👾", category: "Animation" },
  { id: 10194, name: "Cars", tagline: "Ka-chow!", gradient: "from-red-500 to-blue-500", emoji: "🏎️", category: "Animation" },
  { id: 9485, name: "Fast & Furious", tagline: "Family over everything", gradient: "from-blue-700 to-red-700", emoji: "🏎️", category: "Action" },
  { id: 8593, name: "Mission: Impossible", tagline: "Your mission, should you choose…", gradient: "from-red-700 to-gray-800", emoji: "💣", category: "Action" },
  { id: 12476, name: "The Hunger Games", tagline: "May the odds be ever in your favor", gradient: "from-yellow-600 to-red-700", emoji: "🔥", category: "Sci-Fi" },
  { id: 13678, name: "Twilight", tagline: "And so the lion fell in love with the lamb", gradient: "from-blue-900 to-gray-700", emoji: "🐺", category: "Romance" },
  { id: 396535, name: "Men in Black", tagline: "Protecting Earth from the scum of the universe", gradient: "from-black to-gray-700", emoji: "🕶️", category: "Sci-Fi" },
  { id: 1062620, name: "Kingsman", tagline: "Manners maketh man", gradient: "from-blue-800 to-amber-600", emoji: "🎩", category: "Action" },
  { id: 76250, name: "Despicable Me", tagline: "Superbad. Superevil. Superdad.", gradient: "from-yellow-400 to-green-500", emoji: "🍌", category: "Animation" },
];

export const COLLECTION_CATEGORIES = [
  "All",
  "Franchise",
  "Animation",
  "Action",
  "Sci-Fi",
  "Romance",
] as const;
