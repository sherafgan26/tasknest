# tasknest

[![CI](https://github.com/sherafgan26/tasknest/actions/workflows/ci.yml/badge.svg)](https://github.com/sherafgan26/tasknest/actions/workflows/ci.yml)

A small task manager built with React and TypeScript. You can add tasks, mark them as done, edit them inline, or delete them. State lives in component state — there is no backend.

## Stack

- React 18 + TypeScript
- Create React App
- react-icons for the action icons
- Plain CSS with media queries for responsiveness

## Getting started

```bash
npm install
npm start
```

The app runs on [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | What it does |
| --- | --- |
| `npm start` | Run the dev server |
| `npm run build` | Production build into `build/` |
| `npm test` | Run the test runner |

## Project layout

```
src/
├── App.tsx                # Root component, holds the todo state
├── model.ts               # Todo type interface
├── components/
│   ├── InputField.tsx     # Add-task form
│   ├── SingleTodo.tsx     # One row, with done/edit/delete actions
│   ├── TodoList.tsx       # Maps todos to SingleTodo
│   └── styles.css         # Component styles
└── types/jsx.d.ts         # JSX namespace shim
```

## Notes

The edit flow swaps the row from a `<span>` to an `<input>` and focuses it via a ref. Submitting the form (Enter) commits the edit.
