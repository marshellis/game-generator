// Something short to type each day, by level (grades 1-2, 3-4, 5-6, 7-8). One passage a line. Letters, spaces and , . ' ? ! only.
// The race and the boss fights use the same sentences. test/typing.test.ts checks every line.
import { levelFor } from "./words";

const TEXT: Record<number, string> = {
1: `
The cat sat on my hat. Now it is a flat hat.
I see a big red bus. It is full of dogs.
My frog can hop. He hops on top of Pop.
We ran up the hill. Then we fell down.
The sun is hot. The pig is in the mud.
Can a fish ride a bike? No, but it can swim.
I lost my sock. The dog has it on his nose.
The moon is up. It is time for bed.
Look at the duck. He has a tiny blue boat.
I like jam. I like ham. I do not like clams.
A bug is on the rug. Give the bug a hug.
The rain fell all day. We made a fort.
My hen is on the bed. She laid an egg.
Do not wake the bear. He had a long day.
We made a cake. The goat ate it all.
I can run fast. My shoes are green.
The snow is deep. I can not find my dog!
A crab went to the shop. He got a new hat.
Dad has a drum. It is very, very loud.
The fox hid in a box. I can see his tail.
My kite is stuck in a tree. So is my shoe.
We dug a hole in the sand. The sea filled it up.
The owl is up all night. She naps in the day.
I gave the cow a book. She ate page two.
`,
3: `
The dragon was not scary at all. He was only cross because his socks were wet, and dragons hate wet socks.
An octopus has three hearts and eight arms. Think how long it would take to put on gloves!
We built a robot to clean the kitchen. It cleaned out the cookie jar first, and then it took a nap.
Bees do a little dance to tell the other bees where the best flowers are. It is like a map made of wiggles.
My grandma can whistle louder than a train. When she calls us for lunch, the whole street comes.
The pirate opened the chest and found a note. It said that the real treasure was in his other coat.
A snail can sleep for a very long time. Some of them sleep right through a hot, dry summer.
Our team was losing, but nobody gave up. We passed the ball, took one last shot, and hit the post.
If you plant a seed and forget about it, the seed does not mind. It just keeps growing without you.
The penguin wanted to fly, so he bought a ticket. He sat by the window and waved at the birds.
Sharks have been around for longer than trees. They were swimming before there was a single leaf.
Last night the wind knocked on my window. I told it to come back in the morning, and it did.
The baker made a cake as tall as a house. They had to eat the roof before it started to rain.
Your nose can remember smells for years. One sniff of popcorn can take you right back to the fair.
Nobody knew who painted the cow purple. The cow knew, but she had promised to keep it a secret.
A group of flamingos is called a flamboyance. That is a very fancy name for birds who stand on one leg.
The elevator had a button with no number on it. Of course we pushed it. What would you have done?
Sea otters hold hands when they sleep, so they do not drift away from each other in the night.
I taught my dog to play cards. He is not very good, because his tail wags when he has a great hand.
The snowman asked for a scarf, a hat, and a cold drink. We told him that summer was a bad idea.
It takes about eight minutes for light from the sun to reach us. You are always seeing the sun as it was.
The knight forgot his horse, so he rode a cow into battle. The other side laughed so hard that he won.
We followed the tiny footprints across the kitchen, under the table, and straight into the butter.
When you learn something new, your brain builds a little path. Each time you practice, the path gets wider.
`,
5: `
The lighthouse keeper had one rule for visitors, which was never to ask about the green door. So, naturally, it was the first thing that everybody asked about, and he would sigh and put the kettle on.
Honey can last for a very long time without going bad. Jars of it have been found in ancient tombs, still sealed, after thousands of years of waiting for somebody to bring the toast.
The best goalies are not always the fastest ones. They watch the shooter's hips, stay calm, and forget the last goal before the ball is back in the middle of the field.
Nobody believed that the school hamster had escaped again until the principal's hat began to move across the desk, turned left at the stapler, and headed for the door.
On the moon there is no wind and no rain, so footprints left by astronauts can stay there for ages. It may be the quietest place that anyone has ever left a mark.
The inventor's umbrella worked perfectly, except that it only opened indoors. She sold thousands of them to people who were tired of carrying one around for no reason.
A blue whale's heart is enormous, and it beats very slowly when the whale dives. Down there in the dark, it can go several seconds between one beat and the next.
When the power went out, we lit candles and told stories. By the time the lights came back, nobody wanted them, so we switched them off and finished the one about the ghost.
Learning to ride a unicycle is mostly learning to fall off politely. You step down, you nod as if you meant to do that, and then you climb back on and try again.
Volcanoes can build new land. Lava pours into the sea, cools into rock, and piles up until an island appears, ready for the first brave seed to drift ashore.
The map was drawn on the back of a pizza box, which made it hard to tell the mountains from the cheese. We walked for an hour before we noticed that the river was sauce.
Crows are clever enough to solve puzzles, use tools, and remember faces. If you are kind to a crow, there is a good chance that it will know you the next time you meet.
The time machine only went back five minutes. That sounds useless, but it was perfect for catching buses, saving toast, and thinking of a better answer to a joke.
Every snowflake begins as a tiny speck of dust high up in a cloud. Water freezes onto it, six arms start to grow, and it tumbles all the way down to land on your sleeve.
My brother says he can beat anybody at chess, but he always looks at the piece he is about to move. I have never told him this, and I would thank you not to mention it.
The library had a cat called Chapter, who slept on whichever book you needed most. You learned to be patient, or else you learned to read something different that day.
Great builders plan for things to go wrong. A tall building is made to sway a little in the wind, because something that can bend is much harder to break.
There was a troll under the bridge, but he was very reasonable about it. He took cards, gave receipts, and offered a discount to any goat who crossed more than twice a week.
Some deserts are freezing cold. A desert is a place where hardly any rain or snow falls, so much of icy Antarctica counts as one, even though nobody packs sunscreen first.
The trick to a good campfire is patience. Start with twigs, leave gaps for the air, and add bigger sticks slowly, because a fire that is smothered will only give you smoke.
Our spaceship had everything except a horn. This did not seem important until we were stuck behind a very slow comet with nobody at the wheel.
Your bones are always being rebuilt. Tiny cells take away old bone while others lay down new bone, so the skeleton you have now is not quite the one you started with.
She trained for months, and on the day of the race it poured. While the others were staring at the clouds, she tied her laces, grinned, and thought about how much she liked puddles.
The parrot had lived with a judge, a plumber, and an opera singer. When the pipes burst, it found them guilty, told us which wrench to fetch, and sang until the water stopped.
`,
7: `
The oldest trick in magic is getting the audience to look somewhere else. While you are admiring the left hand and its scarlet handkerchief, the right hand has already finished the trick, tidied up, and started thinking about dinner.
Every map tells a small lie. The world is round and paper is flat, so something has to stretch, whether it is shapes, distances, or sizes. A good mapmaker simply decides which lie will cause the least trouble for the person holding it.
The committee met on Tuesday to decide when the next meeting should be. After three hours, two votes, and a plate of excellent biscuits, they agreed that the matter was far too important to settle in a single meeting.
Trees in a forest are connected by threads of fungus running through the soil. Scientists are still working out how much passes between them, but it is clear that what happens underground matters as much as what we can see.
Practice does not make perfect if you only practice your mistakes. Slow down until you can do the hard part correctly, repeat it until it feels dull, and then let the speed arrive on its own. It always turns up in the end.
The submarine's cook had never seen the ocean, although he had lived in it for eleven years. He pictured it as a sort of enormous blue soup, slightly under seasoned, with far too many things swimming about in it.
When a referee makes a bad call, you have about two seconds to choose what kind of player you are. The whistle will not be taken back, but the next play is still completely yours, and everyone on your bench is watching.
Sound cannot travel through empty space, because there is nothing there to carry it. All of those thunderous explosions in the movies would really be silent, which is accurate, dramatic, and terrible for selling popcorn.
The detective studied the muddy boots, the open window, and the half eaten sandwich. It was obvious what had happened, she announced. Then she paused for so long that everyone realized she was hoping somebody else would say it.
A chess computer can look at millions of positions in a second, yet people still love to play each other. Perhaps the point was never to find the best move. Perhaps it was to find out what your friend would do next.
Our town once held a contest to name the new bridge, and the winning entry was simply Bridge. There was an argument, then a recount, and then everyone admitted that, of all the things it might be called, that was the most helpful.
Ancient sailors crossed huge stretches of ocean without any instruments at all. They read the stars, the swell of the waves, and the flight of birds, and they carried the whole map in their memories from one island to the next.
The first version of anything is usually awful, and that is exactly what it is for. You cannot fix a blank page, but you can fix a clumsy sentence, a wobbly table, or a game where the hero falls through the floor.
Nobody had warned the new astronaut about the crumbs. Drop a piece of toast at home and gravity tidies up for you. Drop one in orbit and you will be chasing your breakfast around the cabin until well after lunch.
Lightning is several times hotter than the surface of the sun, though only for an instant. The air around it expands so violently that it makes a shock wave, and by the time that reaches us we have a homely word for it, thunder.
The orchestra had rehearsed for weeks, but the triangle player had only one note, right at the end. He counted four hundred bars of silence, lifted the beater, took a deep breath, and sneezed. The critics called it bold.
It is surprisingly difficult to be random. Ask a crowd of people to pick a number and far too many will choose seven, because it feels less planned than the others. A pair of dice never worries about how it looks.
The haunted house was a disappointment. The ghosts kept regular hours, the stairs had been repaired, and the only chilling thing in the whole building was the freezer, which held one peach yogurt and a label that said do not touch.
Good writers are thieves of small details. They notice the way a man folds his bus ticket, or how a dog waits outside a shop, and years later the ticket and the dog walk quietly into a story as if they had always belonged there.
If you shuffle a pack of cards properly, the order you get has almost certainly never existed before. There are so many possible arrangements that you could shuffle all your life and never expect to see the same one twice.
The mountain does not care how early you got up. It has no opinion about your boots, your schedule, or your photograph from the top. That is why it is such a relief, once in a while, to go and stand on one.
We trusted the robot with the garden, and it did precisely what we asked. Every plant is now the same height, exactly one hand apart, and arranged in alphabetical order. The daisies have never forgiven the dandelions.
A river is never quite the same twice. The water has moved on, the banks have crumbled a little, and the stones have rolled a tiny distance toward the sea. Come back tomorrow and it will be a new river with the old name.
The museum guard had walked past the same painting every night for twenty years. On his last evening he finally stopped, looked at it properly, and noticed that the small figure in the corner was holding a lantern and looking back at him.
`,
};
export const PASSAGES: Record<number, string[]> = Object.fromEntries(
  Object.entries(TEXT).map(([lv, t]) => [lv, t.trim().split("\n").map((l) => l.trim())]),
);

/** Local calendar day, YYYY-MM-DD. */
export const dayOf = (d: Date): string => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** The same passage for everyone in a grade on a given day. The two grades that share a level are half a cycle apart. */
export function passageFor(day: string, grade: number | null): string {
  const list = PASSAGES[levelFor(grade)], n = Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000) + ((grade ?? 3) % 2 ? 0 : list.length / 2);
  return list[((n % list.length) + list.length) % list.length];
}
export const sentences = (grade: number | null): string[] => PASSAGES[levelFor(grade)].flatMap((p) => p.match(/[^.?!]+[.?!]+/g) ?? []).map((x) => x.trim());
