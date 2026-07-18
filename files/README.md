# Project 3 – Database Integration (Users API + Persistent Storage)

This backend API now stores data **permanently in a file** (`database.json`),
instead of just memory — meaning your data survives even if you restart the
server. Full CRUD (Create, Read, Update, Delete) operations are available.

> **Note:** This uses a JSON file as the storage engine (via Node's built-in
> `fs` module) instead of a database package like `better-sqlite3`, because
> that package requires a C++ compiler (Visual Studio Build Tools) to install
> on Windows, which most beginners don't have set up. The core concept is
> identical: the server reads/writes to a persistent file instead of keeping
> data only in memory, and enforces schema rules (required fields, unique
> emails) — this is what the project is actually testing.

## How to Run

1. In the terminal, navigate into this folder:
   ```
   cd project3-api
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```
4. A `database.json` file will be created automatically in this folder — that's your database.
5. Test it in your browser or Postman: `http://localhost:3000/users`

## Endpoints (CRUD)

| Method | URL           | Description                    |
|--------|---------------|----------------------------------|
| POST   | /users        | Creates a new user (Create)     |
| GET    | /users        | Returns all users (Read)        |
| GET    | /users/:id    | Returns a specific user (Read)  |
| PUT    | /users/:id    | Updates a user (Update)         |
| DELETE | /users/:id    | Deletes a user (Delete)         |

### Example body for POST /users:
```json
{
  "name": "Ahmed",
  "email": "ahmed@example.com"
}
```

### Example body for PUT /users/1:
```json
{
  "name": "Ahmed Khan",
  "email": "ahmed.khan@example.com"
}
```

## Schema (Database Design)

Every user record follows this fixed structure:
```json
{
  "id": 1,
  "name": "Ahmed",
  "email": "ahmed@example.com"
}
```
- `name` and `email` are required (cannot be empty) — enforced in the code
- `email` must be unique — two users cannot share the same email
- `id` is auto-generated and never repeats

## Data Integrity

The server enforces these rules on every request (not just trusting the
client), which matches the "Never Trust the Client" principle from the
slides — validation happens before anything gets saved.

## Testing (using curl)

```
# Create
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d "{\"name\":\"Ahmed\",\"email\":\"ahmed@example.com\"}"

# Read all
curl http://localhost:3000/users

# Update
curl -X PUT http://localhost:3000/users/1 -H "Content-Type: application/json" -d "{\"name\":\"Ahmed Khan\",\"email\":\"ahmedk@example.com\"}"

# Delete
curl -X DELETE http://localhost:3000/users/1
```

## Submission

Add this to the `task3` folder in your `decodelabs_tasks` repo (same as you
did for Project 2), then push it to GitHub.
