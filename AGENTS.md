# Rules for coding agents

For Claude Code, Antigravity and any other agent working here.

- `src/soap-calc.js` holds all the chemistry. No dependencies. Keep it working in the browser and in Node.
- A wrong dose can burn someone. Any change to a formula, a constant or an oil range needs a source in `docs/sources.md` and a test with a value worked out by hand, not copied from the code's own output.
- Never add base for the acid value on top of a measured saponification value: it is already counted.
- Never invent a measurement, a lab result or an oil range.
- Keep the safety text visible above the form. Do not shorten it.
- Every visible string exists in both `ar` and `en` in `index.html`.
- Run `npm test` before finishing, and say what you did not test.
- One agent per branch. Changes reach `main` through a pull request the owner approves.
