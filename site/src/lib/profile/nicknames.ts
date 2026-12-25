// Nicknames for new players are picked, never typed: two friendly words and a number. So a new account cannot carry a child's real name,
// a rude word or a phone number, and there is nothing to moderate. Every pair reads fine next to every other; keep it that way.
export const FIRST = ("amber brave breezy bright bubbly busy calm chilly clever cosmic cozy curly dizzy dusty eager fancy fluffy frosty funny fuzzy gentle giant golden " +
  "happy jolly jumpy kind lucky mellow merry mighty misty nimble noisy orange peppy polite proud purple quick quiet royal silver sleepy snowy speedy sunny swift tiny " +
  "tidy velvet wavy wise zippy").split(" ");
export const SECOND = ("acorn badger beaver biscuit bison button cactus comet cricket dolphin donut falcon ferret firefly fox gecko heron igloo jaguar kiwi koala lemur " +
  "lizard llama lynx mango maple marble meteor moose narwhal noodle otter owl panda parrot pebble penguin pepper pickle planet puffin rabbit raccoon robot rocket seal " +
  "sparrow squid teapot tiger toucan turtle waffle walrus wombat yeti zebra").split(" ");
const F = new Set(FIRST), S = new Set(SECOND);

export type Pick = (below: number) => number;
const random: Pick = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
export const nickname = (pick: Pick = random): string => `${FIRST[pick(FIRST.length)]}-${SECOND[pick(SECOND.length)]}-${10 + pick(90)}`;
/** Different ones to choose from. */
export function nicknames(n: number, pick: Pick = random): string[] {
  const out = new Set<string>();
  while (out.size < n) out.add(nickname(pick));
  return [...out];
}
export function isNickname(name: string): boolean {
  const m = /^([a-z]+)-([a-z]+)-([1-9][0-9])$/.exec(name);
  return !!m && F.has(m[1]) && S.has(m[2]);
}

/** PINs for new accounts: six numbers, and not one that everybody tries first. */
export function isNewPin(pin: string): boolean {
  if (!/^[0-9]{6}$/.test(pin)) return false;
  const steps = new Set([...pin].slice(1).map((c, i) => Number(c) - Number(pin[i])));
  return !(steps.size === 1 && [0, 1, -1].includes([...steps][0]));
}
