# Site structure

- data/      content: projects.js, skills.js, views.js (view names + colours)
- sections/  one HTML file per view
- layout/    header, footer, modals
- js/        render.js (card templates), main.js (loader), behaviour files
- css/       main.css

## Add a project or skill
Copy one { ... } block in data/projects.js or data/skills.js, edit it, keep the comma between blocks.
Optional: "wide": true (full-width card), "spread": true (label left, level right).

