import { mkdirSync, writeFileSync } from "node:fs";

// Midnight S'mores Toast — one slice, three pantry ingredients, one minute
// under the grill. Chosen by an internal head-to-head tournament over 12
// candidate recipes, judged on the competition rubric: mouthwatering appeal,
// inventiveness, and beginner-friendliness first.
const RECIPE = `Midnight S'mores Toast
1 slice white bread, 1 tbsp chocolate spread, 6 mini marshmallows, 1 crushed plain biscuit.
Toast the bread golden. Spread the chocolate thick while it is warm so it turns glossy. Scatter the marshmallows, grill for 60 seconds until they puff and toast golden. Shower with biscuit crumbs and eat at once — gooey, crunchy, chocolatey, a campfire in your kitchen with no fire required.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE + "\n", "utf8");
