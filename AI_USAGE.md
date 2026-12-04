# AI usage

OpenAI Codex assisted with the React Native starter project, the native dependency configuration, the screens, state and storage, automated tests, and submission documentation. It used the supplied design prototype as a reference for layout and interactions.

## Reviewed changes

- **Project name.** The design handoff used Rasa as a working name. The project owner instructed Codex to use **Suvai** as the final app name. The native project, launcher, sign-in screens and GitHub repository were updated to show the same name throughout the submission.
- **React Native test dependencies.** The first generated install used stale npm metadata and reported that the Jest preset version was missing. Codex checked the registry, retried with fresh metadata and used the matching React Native and Jest versions in the lockfile.
- **Android release bundling.** The first release build exposed a Zod namespace export that Metro could not transform. Codex added Babel's namespace transform, kept the Worklets plugin last, and verified that the next release build passed with the same validation rules.
- **Registration feedback.** The earlier generated screens described a DummyJSON simulation as account creation. The current screens explain the simulation and guide the user to the working demo login. This makes the result of submitting the form clear.

## Demo preparation

Codex assembled an earlier rehearsal video from Android emulator footage, source excerpts and test output. Its synthetic narration was labeled. Codex also prepared the [demo script](docs/DEMO_SCRIPT.md) with the app steps and relevant files for the owner's final walkthrough.

## Demo images

The built-in ImageGen tool generated the fictional demo portrait and four recipe illustrations. The app bundles the optimized JPEGs. Codex also drafted the ingredients and cooking methods for the bundled Sri Lankan recipes.

<details>
<summary>Image prompts and saved files</summary>

[`demo-avatar.jpg`](src/features/auth/assets/demo-avatar.jpg)

> Use case: photorealistic-natural. Generate one square profile photo for the Suvai recipe app's fictional demo account. Frame a fictional adult Sri Lankan man with short neatly styled black hair, a friendly natural expression, and a plain deep olive collared shirt. Use soft window light and a simple warm beige studio background. Center his face and shoulders with comfortable padding for a circular crop, and make the face readable at mobile avatar size. No text, logos, or watermark.

[`kottu-roti.jpg`](src/features/recipes/assets/kottu-roti.jpg)

> Use case: photorealistic-natural. Create a single landscape 4:3 editorial food photograph for a recipe app of Sri Lankan chicken kottu roti. A generous portion of finely chopped uneven ribbons of godamba flatbread, small pieces of spiced chicken, finely shredded carrot and cabbage, green leeks and a few curry leaves, tossed on a hot griddle until lightly browned. Serve on one simple warm-white ceramic plate with the chopped flatbread clearly visible. Three-quarter close-up overhead angle, warm soft daylight, pared-back earthy table, the dish centered and safe for a 4:3 crop. No text, logos, watermark, or unrelated dishes.

[`dhal-curry.jpg`](src/features/recipes/assets/dhal-curry.jpg)

> Use case: photorealistic-natural. Create a single landscape 4:3 editorial food photograph for a recipe app of Sri Lankan parippu dhal curry. One ceramic bowl of silky coconut-milk red lentil curry, warm golden orange with visible soft split lentils, and a simple tempered topping of dark mustard seeds, shiny curry leaves, and a dried red chili. Photograph at three-quarter overhead angle in warm soft natural daylight. Warm light neutral table and simple props, bowl centered and easy to crop at 4:3. No text, logos, or watermark.

[`coconut-hoppers.jpg`](src/features/recipes/assets/coconut-hoppers.jpg)

> Use case: photorealistic-natural. Create a single landscape 4:3 editorial food photograph for a recipe app of plain Sri Lankan coconut hoppers (appa). Show two or three unmistakable bowl-shaped rice flour and coconut milk pancakes, each with a dark golden, thin lacy upright rim and a soft pale center. On one simple ceramic plate, one hopper tilted to show the bowl shape. Different from flat crêpes: hoppers retain a curved bowl. These are plain hoppers without eggs. Three-quarter overhead angle, warm soft daylight and uncluttered warm off-white table, centered plate for a 4:3 crop. No text, logos, or watermark.

[`fish-ambul-thiyal.jpg`](src/features/recipes/assets/fish-ambul-thiyal.jpg)

> Use case: photorealistic-natural. Create a single landscape 4:3 editorial food photograph for a recipe app of authentic Sri Lankan fish ambul thiyal, a dry sour fish curry. One small plate of chunky firm tuna cubes coated with a dark black pepper and goraka spice paste, rich dark brown and nearly black with a matte, almost dry finish. A few wilted deep green curry leaves, no pool of gravy. Three-quarter overhead angle, soft natural window light, warm neutral stone tabletop, centered dish for a 4:3 crop. No text, logos, or watermark.

</details>
