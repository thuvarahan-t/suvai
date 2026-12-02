# AI usage

OpenAI Codex assisted with the React Native starter project, the native dependency configuration, the screens, state and storage, automated tests, and submission documentation. It used the supplied design prototype to match the app's copy, layout and interaction states. The prototype used the working name Rasa. The user directed that the delivered app be named **Suvai**, and the displayed name, native project, launcher icon and authentication copy were updated to use it. The GitHub repository was later renamed to `suvai`.

The first generated install attempt used npm's cached package information. It incorrectly reported that the React Native Jest preset version did not exist. The project setup was corrected after checking the npm registry and retrying with fresh metadata, so the lockfile uses the matching React Native and Jest packages.

The first production build also exposed a Zod namespace export that the Metro pipeline could not transform. Codex added the namespace transform to Babel and kept the Worklets plugin last. The release build then passed with the same Zod validation code.

Codex also assembled the demo from the signed app running on an Android emulator and excerpts of the actual source and test output. Its synthetic Windows narration is labeled throughout the video. The script in `docs/DEMO_SCRIPT.md` gives the assignment owner the corresponding app steps and source files for a personal walkthrough.

The assignment owner should add their own implementation review or correction here after reviewing the source and preparing the narrated code walkthrough.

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
