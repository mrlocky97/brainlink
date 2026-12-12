# 🧠 BrainLink

An interactive puzzle solver and algorithm visualizer built with Angular and TypeScript.

## About the project

BrainLink is a personal software engineering project focused on exploring algorithms, data structures, computational geometry and constraint satisfaction problems through an interactive puzzle game.

The objective is to connect brains and circles using horizontal or vertical lines without crossing other connections or obstacles.

## Technical concepts

- Bipartite graphs
- Adjacency lists
- Computational geometry
- Segment intersection detection
- Constraint satisfaction problems
- Recursion and backtracking
- Search optimization and MRV heuristics
- Algorithm complexity analysis

## Tech stack

- Angular
- TypeScript
- Vitest
- SVG (planned)
- Git and GitHub

## Development roadmap

- [x] Data modeling
- [x] Bipartite graph representation
- [x] Node alignment validation
- [x] Obstacle detection
- [x] Segment intersection detection
- [x] Initial unit tests
- [ ] Recursive search
- [ ] Backtracking solver
- [ ] Minimum Remaining Values heuristic
- [ ] Performance benchmarks
- [ ] Interactive game interface
- [ ] Algorithm execution visualizer
- [ ] Public deployment

## Getting started

```bash
npm install
npm start
```

## Running tests

```bash
npx ng test --watch=false
```

## Architecture

The algorithm engine is designed independently of the user interface, separating data models, graph construction, geometric validators and solving strategies.

## Project status

Currently under active development.

The main objective is to understand, implement, test and visualize different algorithmic approaches to solving constraint-based puzzles.
