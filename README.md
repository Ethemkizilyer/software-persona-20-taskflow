# TaskFlow REST API

TaskFlow is an educational Node.js/Express REST API for a small software team's task workflow. It covers task CRUD, a request logger, and optional status/priority filters and reports.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm start
```

The API starts at `http://localhost:3000`. Use `npm run dev` for Node's watch mode and `npm test` for the automated CRUD checks.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/tasks` | List tasks; optional `status`, `priority`, `assignee`, `sort`, `page`, `limit` |
| POST | `/tasks` | Create a task |
| GET | `/tasks/:id` | Get one task |
| PATCH / PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/tasks/search?keyword=api` | Search task text |
| GET | `/tasks/assignee/:assignee` | Filter by assignee |
| GET | `/reports/summary` | Task counts |
| GET | `/reports/completed` | Completed tasks |
| GET | `/reports/pending` | Tasks not yet completed |

### Create task example

```json
{
  "title": "Plan release",
  "description": "Prepare the first project release",
  "priority": "high",
  "assignee": "Musa"
}
```

Allowed priorities are `low`, `medium`, `high`; statuses are `todo`, `in_progress`, `completed`. New tasks default to `todo`. Invalid payloads return HTTP 400 with details. Data is intentionally held in memory and resets when the server restarts.

## Tests and submission artifacts

- Run the smoke tests with `npm test`.
- Import `postman/TaskFlow.postman_collection.json` into Postman. The collection covers the required CRUD requests.
- `docs/PROJECT_OVERVIEW.md` contains the concise project scenario and system overview.

Capture your own Postman screenshots after running the API; screenshots are not fabricated or included.
