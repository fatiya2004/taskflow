# TaskFlow

A small task manager built with Angular for the Angular course (G2IG5).

## Features

- Task list with an empty state message (`@if` / `@for`)
- Add a task and clear all tasks, with a live counter (signals + `computed`)
- Mark a task as done or undo it (`TaskCard` component with `input()` / `output()`)
- Button to rename the page title
- Pipes: `uppercase` for titles and `date` for due dates
- `TaskService` shared by the components
- Routing with two pages: `/home` and `/tasks`

## Run the project

Install the dependencies with `npm install`, then start the dev server with `ng serve` and open `http://localhost:4200`.

## Project structure

- `src/app/task.model.ts`: the `Task` interface
- `src/app/task.ts`: `TaskService`
- `src/app/task-list/`: page that lists the tasks
- `src/app/task-card/`: one task card
- `src/app/home/`: home page