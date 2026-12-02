# AI usage

OpenAI Codex assisted with the React Native starter project, the native dependency configuration, the screens, state and storage, automated tests, and submission documentation. It used the supplied design prototype to match the app's copy, layout and interaction states. The prototype used the working name Rasa. The user directed that the delivered app be named **Suvai**, and the displayed name, native project, launcher icon and authentication copy were updated to use it. The GitHub repository uses the name from the requested setup command.

The first generated install attempt used npm's cached package information. It incorrectly reported that the React Native Jest preset version did not exist. The project setup was corrected after checking the npm registry and retrying with fresh metadata, so the lockfile uses the matching React Native and Jest packages.

The first production build also exposed a Zod namespace export that the Metro pipeline could not transform. Codex added the namespace transform to Babel and kept the Worklets plugin last. The release build then passed with the same Zod validation code.

Codex also assembled the demo from the signed app running on an Android emulator and excerpts of the actual source and test output. Its synthetic Windows narration is labeled throughout the video. The script in `docs/DEMO_SCRIPT.md` gives the assignment owner the corresponding app steps and source files for a personal walkthrough.

The assignment owner should add their own implementation review or correction here after reviewing the source and preparing the narrated code walkthrough.
