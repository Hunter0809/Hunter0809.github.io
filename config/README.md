# Site configuration

- site.json, hero.json and about.json control the page metadata, profile, CV links, and introduction.
- news.json is ordered newest first. Each entry contains a date and an array of text segments with optional strong or href.
- publications.json contains the paper metadata, the external link, and the reader pdfUrl. Match its id in publication-previews.json to customize the article preview.
- experience.json and education.json feed the timeline and academic background.
- research.json and projects.json share the card schema. Use details for paragraphs, link for the app, repo for code, and an optional video for hover playback.
- awards.json and scholarships.json appear separately in the header. Set enabled to toggle each section. Each item uses title, organization (Chinese name), year (four digits), optional date, and optional description and image. Preserve separate records for repeated awards.
- paper-recommendations.json configures related papers for each publication. With an empty endpoint, the browser fetches Hugging Face papers directly.
- theme.jsonc defines the light palette. Dark overrides live in src/index.css.

Image paths beginning with assets/ resolve under src/. Certificate thumbnails are generated during the Vite build. Public PDF links begin with /assets/. Run npm run validate:config to check the schema and asset references.
