# 🎉 Team Kudos Board

A small web app where teammates post kudos (a name and a message) and see them listed, newest first.

**Tech:** Node.js, Express, plain HTML/JS. Data lives in memory, so it resets when the server restarts.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install      # install dependencies
npm start        # start the server
npm run dev      # start with auto-restart on file changes (nodemon)
npm test         # run the automated tests
```

Then open http://localhost:3000.

## Project structure

| File | Purpose |
| --- | --- |
| `package.json` | App metadata, scripts, and dependencies |
| `server.js` | Express server: serves the page plus `GET` and `POST /api/kudos` |
| `kudos.js` | `Kudos` class, `addKudos()`, `getAllKudos()`, and the in-memory list |
| `public/index.html` | The form and the kudos list |
| `tests/kudos.test.js` | Automated tests (Node's built-in test runner) |
| `.github/workflows/ci.yml` | CI that runs the tests on every push and PR |
| `.env` | Local settings (`PORT`). Not committed |

## API

- `GET /api/kudos` returns all kudos, newest first.
- `POST /api/kudos` with JSON `{ "name": "Asha", "message": "Great demo!" }` returns `201` and the new kudos, or `400` if either field is empty.

## Deploy on Render

1. Push this repo to GitHub.
2. On [Render](https://render.com), create a **New → Web Service** and connect the repo.
3. Build command: `npm install`. Start command: `npm start`.
4. Render sets `PORT` automatically, and the server reads it.

## Session branches

- `main` is the working app.
- `day1-planted-bug` contains one deliberate bug for the Day 1 debugging exercise. Run `npm test` on that branch to see it fail.
