# WaveHub

Music downloader + community tools directory. Node.js/Express backend, MongoDB (Mongoose) database, EJS views, vanilla JS frontend, mobile-style bottom navigation.

## Features

- **Home** — paste a YouTube link, get the best audio/video download link.
- **Tools** — browse apps/links shared by the community (search + category filter).
- **Add (+ button)** — submit a new tool: name, link, size, category, owner contact number, description.
- **History** — last 30 downloads, stored in MongoDB.

## Local setup

```bash
npm install
cp .env.example .env
# edit .env and paste your real MongoDB connection string into MONGODB_URI
npm run dev
```

App runs at `http://localhost:3000`.

## Environment variables

| Variable      | Description                                  |
|---------------|-----------------------------------------------|
| `MONGODB_URI` | MongoDB Atlas connection string               |
| `PORT`        | Port to listen on (Render sets this for you)  |

**Important:** never commit your real `.env` file or paste your connection string in public places — anyone with it can read/write your database. If a connection string has ever been shared publicly, rotate the database user's password in MongoDB Atlas (Database Access → Edit user → Edit password).

## Deploy to Render

1. Push this project to a GitHub repo (`.env` is git-ignored automatically).
2. On [Render](https://dashboard.render.com), click **New +** → **Web Service** and connect the repo.
3. Render will detect `render.yaml`. Otherwise set manually:
   - Build command: `npm install`
   - Start command: `npm start`
4. Under **Environment**, add `MONGODB_URI` with your real connection string.
5. Deploy. Render gives you a live `https://your-app.onrender.com` URL.

## Project structure

```
server.js              entry point
config/db.js           MongoDB connection
models/Tool.js          community tool/app schema
models/DownloadHistory.js  download history schema
routes/download.js      YouTube extraction + history API
routes/tools.js          tools CRUD API
views/                   EJS pages (home, tools, add-tool, history)
public/css/style.css     styling
public/js/               frontend logic per page
```
