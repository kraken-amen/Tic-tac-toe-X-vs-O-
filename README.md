# Tic-Tac-Toe Game 🎮

A modern, interactive Tic-Tac-Toe game built with **Next.js 16**, **React 19**, and **TypeScript**. This project features a clean UI, real-time game state management, and automatic win detection.

## 🎯 Features

- **Two-Player Gameplay**: Classic X vs O gameplay
- **Win Detection**: Automatically detects winning combinations (rows, columns, diagonals)
- **Draw Detection**: Identifies when the game ends in a draw
- **Turn Indicator**: Shows whose turn it is
- **Game State Management**: Uses React hooks for efficient state management
- **Responsive Design**: Clean and centered layout
- **TypeScript**: Fully typed for better development experience

## 🚀 Getting Started

### Prerequisites

- Node.js (v20 or higher recommended)
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/kraken-amen/Tic-tac-toe-X-vs-O-
cd tic-tac-toe
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to play the game.

## 🎮 How to Play

1. The game starts with **X** going first
2. Click on any empty cell to place your mark (X or O)
3. Players alternate turns automatically
4. The first player to get **3 marks in a row** (horizontally, vertically, or diagonally) wins
5. If all cells are filled with no winner, the game ends in a **draw**

## 📁 Project Structure

```
tic-tac-toe/
├── src/
│   └── app/
│       ├── compo/
│       │   └── cell.tsx          # Individual cell component
│       ├── globals.css            # Global styles
│       ├── layout.tsx             # Root layout
│       └── page.tsx               # Main game logic
├── public/                        # Static assets
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
└── next.config.ts                 # Next.js configuration
```

## 🛠️ Technologies Used

- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library with latest features
- **[TypeScript 5](https://www.typescriptlang.org/)** - Type safety
- **CSS** - Custom styling

## 🎨 Game Logic

### Win Conditions

The game checks for 8 possible winning combinations:
- **Rows**: [0,1,2], [3,4,5], [6,7,8]
- **Columns**: [0,3,6], [1,4,7], [2,5,8]
- **Diagonals**: [0,4,8], [2,4,6]

### State Management

- `cell`: Array of 9 strings representing the board state
- `turn`: Current player's turn ("X" or "O")
- `winners`: Game result ("X wins", "O wins", "draw", or empty)

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Future Enhancements

Potential features to add:
- Reset/New Game button
- Score tracking across multiple games
- Player names customization
- AI opponent (single-player mode)
- Animations for winning combinations
- Sound effects
- Different board sizes (4x4, 5x5)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 👨‍💻 Author

Built with ❤️ using Next.js and React

---

**Enjoy the game!** 🎉
