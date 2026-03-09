# Vue3 Todo App

A test project built with **Vue 3**, **TypeScript**, **Pinia**, **Vue Router**, and **Axios**.

## Data

All data is fetched from [JSONPlaceholder](https://jsonplaceholder.typicode.com/) — a free mock REST API for testing and prototyping.

- **Users** — fetched from `/users`, used to loop through the users list and search for an item matching the entered data (name and phone number) with the .
- **Todos** — fetched from `/todos`, displayed in a filterable table with status and user-based filtering.

## Getting Started

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```