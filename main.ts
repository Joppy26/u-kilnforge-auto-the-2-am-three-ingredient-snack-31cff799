// Craft notes
// Draft ideas considered:
// 1. Microwave nachos: tortilla chips, shredded cheese, hot sauce. Fast and
//    craveable, but chips go soggy and it reads more like assembly than a recipe.
// 2. Peanut butter banana toast: bread, peanut butter, banana. Plausible at
//    home, but sweet and cold, less of a hot 2 AM craving.
// 3. Grilled cheese with a fried egg: bread, cheese, egg. Delicious, but it
//    quietly needs butter or oil for the pan, which breaks the three limit.
// 4. Cheesy egg ramen: instant ramen, egg, sliced cheese. Hot, salty, creamy,
//    one pot, four minutes, and every ingredient plausibly sits in a kitchen
//    at 2 AM. Picked this one.
// Revision pass: cut the first draft down, named the total time and the one
// pot up front, kept the yolk runny on purpose, and spelled out why it tastes
// good (yolk plus cheese makes the sauce) instead of just listing steps. No
// extra ingredient is named anywhere, so the count stays exactly three.

import { mkdirSync, writeFileSync } from "node:fs";

// Revision craft note: the vague "splash" of reserved broth was the weak
// point, since too much makes soup and too little makes glue. Naming about
// 3 spoonfuls makes the yolk and cheese sauce ratio repeatable at 2 AM
// without adding a fourth ingredient or a measuring step.
const entry = `Cheesy Egg Ramen (4 minutes, one pot)

Ingredients (exactly 3):
1. 1 pack instant ramen, with its seasoning packet
2. 1 egg
3. 1 slice cheese

Steps:
Boil the noodles for 2 minutes. Drain off most of the water, leaving about 3 spoonfuls behind, and stir in the seasoning. Crack the egg on top, cover, and wait 1 minute so the white sets and the yolk stays runny. Lay the cheese over everything, cover again for 30 seconds to melt. Stir once: the runny yolk and melted cheese turn that broth into a creamy, salty sauce coating every noodle. Eat straight from the pot.`;

if (entry.length < 1 || entry.length > 600 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1 to 600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
