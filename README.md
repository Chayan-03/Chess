# Chess

A full-stack online chess game built with React, TypeScript, Vite (frontend), and Node.js (backend using WebSockets). Play chess against other users in real-time in your browser.

## Features

- **Real-time Multiplayer:** Play chess online against other users.
- **Frontend:** Built with React, TypeScript, Vite, and styled using Tailwind CSS.
- **Backend:** Node.js server manages game state and user connections via WebSockets.
- **Game Logic:** Uses [chess.js](https://github.com/jhlywa/chess.js) for move validation and board state.
- **Routing:** React Router manages navigation between screens.
- **ESLint & TypeScript:** Code quality and type safety throughout the project.

## Getting Started

### Prerequisites

- Node.js (v18 or above recommended)
- npm or yarn

### Installation

**Clone the repository:**
```bash
git clone https://github.com/Chayan-03/Chess.git
cd Chess
```

**Install dependencies for frontend and backend:**
```bash
cd frontend/frontend
npm install
# or yarn
cd ../../backend
npm install
# or yarn
```

### Running the Application

**Start the backend WebSocket server:**
```bash
cd backend
npm start
```
By default, the server runs on `ws://localhost:8080`.

**Start the frontend:**
```bash
cd frontend/frontend
npm run dev
```
The React app will start (default: `localhost:5173`). Open it in your browser.

## Project Structure

```
Chess/
├── backend/
│   ├── src/
│   │   ├── Game.ts
│   │   ├── GameManager.ts
│   │   ├── index.ts
│   │   └── messages.ts
├── frontend/
│   └── frontend/
│       ├── src/
│       │   ├── screens/
│       │   │   ├── Landing.tsx
│       │   │   └── Game.tsx
│       │   ├── components/
│       │   │   └── ChessBoard.tsx
│       │   ├── hooks/
│       │   │   └── useSocket.ts
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── index.css
│       ├── vite.config.ts
│       └── index.html
```

## How It Works

- **Frontend:** Presents a landing screen and a game screen. Users can click 'Play Game' to join a chess match. The interface updates in real-time using WebSockets.
- **Backend:** Handles user connections, matches users into games, validates moves, and broadcasts game updates.
- **Game State:** Each game is managed with chess.js, ensuring valid moves and tracking the board.

## Development & Linting

- ESLint is configured for both JavaScript and TypeScript best practices.
- Supports React hooks and Vite-specific lint rules.
- Easily expandable for stricter linting or stylistic rules (see `frontend/frontend/README.md`).

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](LICENSE)

## Acknowledgements

- [chess.js](https://github.com/jhlywa/chess.js)
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)