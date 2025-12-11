# IS201 Otter Application

A React-based web application featuring otter information and an interactive Snake-style game.

## Features

- **Home Page**: Information about otters, fun facts, habitat details, and Tableau visualizations
- **Otter Swim Game**: A Snake game where you control a cute otter collecting fish

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Project Structure

```
is201/
├── public/           # Static assets (images, etc.)
│   └── otter.jpg
├── src/
│   ├── components/   # React components
│   │   └── OtterGame.jsx
│   ├── styles/       # CSS files
│   │   ├── main.css
│   │   └── OtterGame.css
│   ├── App.jsx       # Main app component with routing
│   └── main.jsx      # Entry point
├── index.html        # Main HTML file (renders the React tree)
├── package.json
└── vite.config.js
```

## Technologies Used

- React 18
- React Router v6
- Vite (build tool)
- Canvas API (for game rendering)
