# OpenShelf – Online Library

A beginner-friendly academic project built with React, Node.js and Express. It has no database.

## Features
- Home, Books, Novels, About and Contact pages
- Register and Login pages
- Search and category filter for books
- Read sample book content online
- Registration and login demo using browser LocalStorage
- Contact form stores messages in browser LocalStorage
- Responsive layout for desktop and mobile

## Requirements
- Node.js (LTS version recommended)
- npm
- VS Code (recommended)

## Run the project in development mode

1. Extract the ZIP file.
2. Open the extracted `online-library` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the React development server:

   ```bash
   npm run dev
   ```

6. Open the URL shown in the terminal, normally `http://localhost:5173`.

## Run using the Node.js / Express server

Build the React frontend:

```bash
npm run build
```

Start the Express server:

```bash
npm start
```

Open `http://localhost:3000`.

## Important academic notes
- There is no database. Users, the current login session and contact messages are stored in the browser's LocalStorage.
- LocalStorage is specific to the browser and device. Clearing browser data removes the saved information.
- This is a demonstration only. Passwords are not securely protected, and this login method must not be used for a real public website.
- Book passages are short sample texts for demonstrating the reading page. Replace or extend them with books you have permission to publish.
- The contact form saves messages locally; it does not send email.

## Suggested DevOps pipeline later
1. Push this project to GitHub.
2. Configure Jenkins to install dependencies and run `npm run build`.
3. Add automated tests.
4. Deploy the built application using Docker or a Node.js hosting service.
5. Monitor application availability and resource usage.
