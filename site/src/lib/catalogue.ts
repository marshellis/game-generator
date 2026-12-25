// TEMPORARY rows: replaced by game.json version 2 when it lands. Same fields.
export type Input = "camera" | "keys" | "tap" | "pencil";
export const INPUT_LABEL: Record<Input, string> = { camera: "Camera", keys: "Keys", tap: "Tap", pencil: "Puzzle" };
export interface CatalogueGame { id: string; url: string; title: string; short: string; emoji: string; author: string; createdAt: string; isNew: boolean; shelf: string; input: Input; players: string; friends: boolean; phone: boolean; notes: string[] }
const T = `wizard|Hand Wizard|Cast spells with your hands. Alone or with friends.|🧙|Marshall|move|camera|1-4|y|
temple|Temple Escape|Run, jump and duck away from a stone guardian.|🏃|Marshall|move|camera|1|y|
racer|Eye Racer|Look where you want to drive.|🏎️|Marshall|racing|camera|1|y|
blade|Blade Storm|Slice flying fruit with sword hands.|🍉|Marshall|move|camera|1|y|
wings|Dragon Wings|Flap your arms. You are the dragon.|🐉|Marshall|move|camera|1|y|
pongtower|Ping Pong Tower|Your hand is the paddle. The tower never ends.|🏓|Marshall|sports|camera|1-4|y|
goalie|Super Goalie|Stop the ball with your real hands.|🧤|Marshall|sports|camera|1|y|
tower|Infinity Tower|Box your way up a tower that never ends.|🥊|Marshall|move|camera|1|y|
ski|Finger Ski|Two fingers are your skis. Race and flip.|⛷️|Marshall|sports|camera|1|y|
stick|Top Shelf: Real Stick|Lacrosse with your own real stick.|🥍|Marshall|sports|camera|1+|n|
flappy|Flappy|Tap to flap through the pipes.|🐦|Marshall|jump|tap|1|y|
glass-bridge|Glass Bridge|One panel holds, one shatters. Jump!|🌉|Marshall|jump|keys|1+|y|
cop-chase|Cop Chase|Outrun the cops through a neon city.|🚔|Marshall|racing|keys|1|y|
gilla|Gilla|Swing through the Christmas backrooms. Don't get caught.|🐒|Marshall|battle|keys|1|n|Scary
warfront|Warfront|Tanks, helicopters and two huge armies.|🪖|Marshall|battle|keys|1|n|Shooting
sudoku|Sudoku|Fill the grid. Every number once.|🔢|Marshellis Games|puzzles|pencil|1|y|`;
export const catalogue = (): CatalogueGame[] => T.split("\n").map((l) => { const [id, title, short, emoji, author, shelf, input, players, phone, notes] = l.split("|") as string[]; return { id: id!, url: "#", title: title!, short: short!, emoji: emoji!, author: author!, createdAt: "2026-12-20", isNew: id === "ski", shelf: shelf!, input: input as Input, players: players!, friends: players !== "1", phone: phone === "y", notes: notes ? [notes] : [] }; });
