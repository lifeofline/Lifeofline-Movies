# Lifeofline Shayar — Alexa skill

Ready to import as an Alexa-hosted (Node.js) skill once the Amazon developer account exists.

- `skill-package/skill.json` — store listing (Hindi + English, India only), icons, privacy links, audio player.
- `skill-package/interactionModels/custom/hi-IN.json`, `en-IN.json` — what listeners can say.
- `lambda/index.js` — the skill; `lambda/shayar.js` — the sher logic (tested without Alexa).
- `tools/cut_clips.py` — cuts episodes into per-sher clips (phone/box copy + Alexa copy) and writes catalogue parts.

Catalogue: `https://movies.lifeofline.com/shayar/catalog.json` (`{base, shers:[{id, poet, ghazalId, ghazal, n, famous, themes, r, m}]}`), clip paths relative to `base`.

Steps once the account exists (done by Claude in the signed-in browser):
1. Create skill "Lifeofline Shayar", Custom model, Alexa-hosted Node.js, region nearest India.
2. Paste the two interaction models, build them.
3. Paste `lambda/` files, deploy.
4. Point `SHAYAR_CATALOG` at the catalogue; test every command in the simulator in Hindi and English.
5. Fill distribution from `skill.json`; enable testing on the owner's Echo.
