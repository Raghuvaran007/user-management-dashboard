# User Management Dashboard

A responsive React dashboard for viewing, searching, filtering, sorting, adding, editing, and deleting users through the JSONPlaceholder `/users` REST API.

## Features

- Fetch and display users with ID, first name, last name, email, department, and row actions
- Add users with client-side validation and simulated `POST` persistence
- Edit existing users with a pre-filled form and simulated `PUT` persistence
- Delete users after confirmation using a simulated `DELETE` request
- Search across ID, name, email, and department
- Filter popup for first name, last name, email, and department
- Clickable column sorting with ascending and descending order
- Pagination with 10, 25, 50, and 100 row limits
- Responsive table layout for desktop, tablet, and mobile screens
- Friendly API error messages and success notices
- Unit tests for mapping, validation, search, filtering, sorting, and pagination helpers

## Tech Stack

- React
- Vite
- JavaScript
- Axios
- CSS3
- Vitest

## Setup

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

The Vite development server usually runs at:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

## Run Tests

```bash
npm test
```

## Project Structure

```text
user-management-dashboard/
├── src/
│   ├── api/
│   │   └── userService.js
│   ├── components/
│   │   ├── ConfirmDelete.jsx
│   │   ├── FilterPopup.jsx
│   │   ├── Header.jsx
│   │   ├── Pagination.jsx
│   │   ├── SearchBar.jsx
│   │   ├── UserForm.jsx
│   │   └── UserTable.jsx
│   ├── hooks/
│   │   └── useUsers.js
│   ├── styles/
│   │   └── global.css
│   ├── test/
│   │   └── userTransforms.test.js
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   ├── userTransforms.js
│   │   └── validators.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## API Details

Base endpoint:

```text
https://jsonplaceholder.typicode.com/users
```

The application uses:

- `GET /users` to load users
- `POST /users` to simulate adding a user
- `PUT /users/:id` to simulate editing a user
- `DELETE /users/:id` to simulate deleting a user

JSONPlaceholder returns successful responses for write operations, but it does not permanently store changes on the server. The dashboard updates local React state after each successful response so the UI still behaves like a normal CRUD application.

## Engineering Assumptions

- JSONPlaceholder provides `name`, not separate `firstName` and `lastName` fields. The app splits the first word into `firstName` and stores the remaining words as `lastName`.
- JSONPlaceholder provides `company.name`, not a real `department`. The app maps `company.name` into the dashboard's `department` field. If a company name is missing, it assigns a fallback department from a fixed department list.
- New users added through JSONPlaceholder are simulated. The app keeps them in local state so the user sees the created record immediately.

## Validation and Error Handling

- First name, last name, email, and department are required.
- Email must match a standard email pattern.
- API failures are caught and displayed as friendly messages.
- Invalid form fields show inline messages before any network request is sent.

## Challenges Faced

- JSONPlaceholder is read-only for persistence, so the app must synchronize successful simulated responses with local state.
- The API schema does not exactly match the assignment schema, so the data mapping layer isolates those transformations from the UI.
- Table data needs to remain usable on small screens, so the desktop table becomes labeled stacked rows on mobile.

## Future Improvements

- Add authentication and role-based access control.
- Persist data to a real backend database.
- Add server-side pagination, sorting, and filtering for larger datasets.
- Add integration tests around full user flows.
- Add optimistic updates with rollback when API requests fail.

## Submission Notes

For final submission, share:

- A public GitHub repository link containing this project
- A deployed project link from Netlify, Vercel, GitHub Pages, or similar
- A 3-5 minute screen recording explaining the project and code walkthrough
