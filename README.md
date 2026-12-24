# HelpDesk Lite

A simple web app where a small office can report and track problems.

## Tech stack

- React (Vite)
- Tailwind CSS
- React Router
- localStorage (no backend)

## Features

- Dashboard with ticket counts
- Ticket list with search and filters
- New ticket form with validation
- Ticket details with inline editing, status change and delete
- Responsive layout

## Ticket fields

| Field | Values |
| --- | --- |
| id | unique |
| title | required |
| description | required |
| category | IT, HR, Facilities, Other |
| priority | Low, Medium, High |
| status | Open, In Progress, Done |
| createdAt | set automatically |

## Getting started

After issue #1 is merged:

```bash
git clone https://github.com/YOUR-USERNAME/helpdesk-lite.git
cd helpdesk-lite
npm install
npm run dev
```

## How to contribute

1. Pick an issue assigned to you.
2. Update `main`: `git checkout main` then `git pull`.
3. Create a branch: `git checkout -b feature/<issue-number>-short-name`.
4. Commit your work and push the branch.
5. Open a pull request into `main`, write `Closes #<issue-number>` and add a screenshot.
6. Fix review comments on the same branch.

Never push directly to `main`.

## Roadmap

| Week | Work |
| --- | --- |
| 1 | Project setup, layout, ticket list with sample data |
| 2 | Ticket form, localStorage, details page, delete |
| 3 | Search and filters, dashboard, empty states, responsive fixes |
| 4 | Dark mode (bonus), deployment, screenshots |

## License

MIT, see [LICENSE](LICENSE).
