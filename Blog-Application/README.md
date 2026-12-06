# Blog Application — Assignment 9

A responsive blog application made with React, Vite, Axios and JSON Server.

## Required features

- Add a blog post
- View a complete blog post
- Edit an existing post
- Delete a post
- Search posts by keyword (title, content, author or category)
- Optional image or video URL in a post
- Maximum content length: 1,000 words
- Loading, API error/retry and empty-result messages

## Run locally

Requirements: Node.js 18+ and npm.

1. Extract the ZIP and open this folder in VS Code.
2. Install packages:

   ```bash
   npm install
   ```

3. Start the React app and JSON Server together:

   ```bash
   npm run dev:all
   ```

4. Open `http://localhost:5173`.

JSON Server runs at `http://localhost:3001`. To run them separately, use `npm run server` and `npm run dev` in two terminals.

## Mock API

The `db.json` file contains the `blogs` collection. Axios calls these JSON Server endpoints:

| Method | Endpoint | Use |
|---|---|---|
| GET | `/blogs` | Get all posts |
| POST | `/blogs` | Add a post |
| PUT | `/blogs/:id` | Update a post |
| DELETE | `/blogs/:id` | Delete a post |

Changes are saved by JSON Server to `db.json` while the server is running.

## Media

Paste a direct, publicly accessible HTTPS image or video URL. The URL is stored with the post; this project does not upload files to a hosting service.

## Production build

```bash
npm run build
```
