// The kinds of game a maker can start from. Each is a whole game that plays well already: site/src/starts/<kind>/ and base.js (docs/studio.md
// "Starting from a game that works"). The set comes from what the family's children have made and asked for. `what`: for the maker, in few words.
export interface Kind { kind: string; name: string; what: string }
export const KINDS: Kind[] = [
  { kind: "platformer", name: "Run and jump", what: "Jump over spikes, grab coins and reach the flag." },
  { kind: "battle", name: "Battle", what: "Dodge, throw and beat every wave of robots." },
  { kind: "racer", name: "Racing", what: "Steer through the bends and beat the other cars." },
  { kind: "tower-defense", name: "Tower defense", what: "Build towers that stop what comes down the path." },
  { kind: "sports", name: "Sports", what: "One against one, first to five goals." },
  { kind: "explorer", name: "3D world", what: "Walk around an island and find what is hidden." },
  { kind: "puzzle", name: "Puzzle", what: "Swap pieces to make three in a row." },
  { kind: "quiz", name: "Quiz", what: "Answer quickly, with your own questions." },
  { kind: "friends", name: "Play with friends", what: "Up to four players, each on their own screen." },
];
export const isKind = (k: unknown): k is string => KINDS.some((x) => x.kind === k);
