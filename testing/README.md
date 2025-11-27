# Testing & Debugging Like a Pro – JavaScript / TypeScript

Code for the **PyCon Senegambia workshop**:

> **Testing & Debugging Like a Pro in JavaScript & TypeScript** (90 minutes)

This repo is structured around the flow of the workshop:

1. **01_basics** – warm-up & first tests
2. **02_unit_tests** – unit testing exercises (with solutions)
3. **03_debugging** – buggy async code for live debugging
4. **04_mocking** – mocking APIs & external dependencies
5. **05_real_world** – mini real-world style exercise

Each folder contains **exercise files** and usually a matching
`*.solution.*` file for you to compare afterwards.

## Requirements

- Node.js 18+
- Git
- VS Code (recommended)
- npm or yarn

## Setup

```bash
git clone <your-repo-url>
cd testing-debugging-js-ts-workshop

npm install
# or
yarn install
```

Run tests:

```bash
npm test
# or
yarn test
```

Run tests with coverage:

```bash
npm run test:coverage
```

## Folder Structure

```text
.
├── README.md
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── .gitignore
├── src
│   ├── 01_basics
│   ├── 02_unit_tests
│   ├── 03_debugging
│   ├── 04_mocking
│   └── 05_real_world
└── (no build step needed for the workshop)
```

During the workshop you’ll mostly edit files in `src/**`.

You can treat `*.solution.*` files as reference implementations for after
the hands-on exercise.
