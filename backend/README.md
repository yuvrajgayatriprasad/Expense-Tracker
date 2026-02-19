# ExpenseIQ Backend

A Node.js + Express REST API backend for the ExpenseIQ expense tracking app.

## Tech Stack
- **Runtime**: Node.js  
- **Framework**: Express.js  
- **Language**: JavaScript  

## Setup

```bash
cd backend
npm install
npm run dev    # development with auto-reload (nodemon)
npm start      # production
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login with email & password |
| POST | `/api/auth/register` | Register new user |

### Expenses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses` | Get all expenses (filter by `category`, `month`, `year`) |
| POST | `/api/expenses` | Add new expense |
| PUT | `/api/expenses/:id` | Update expense |
| DELETE | `/api/expenses/:id` | Delete expense |

### Stats
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats/summary` | Monthly summary & category breakdown |

## Demo Credentials
- **Email**: demo@expenseiq.com  
- **Password**: demo123  

## Example Requests

```bash
# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@expenseiq.com","password":"demo123"}'

# Get all expenses
curl http://localhost:3001/api/expenses

# Add expense
curl -X POST http://localhost:3001/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"amount":450,"category":"Food & Dining","description":"Swiggy order"}'

# Get stats
curl http://localhost:3001/api/stats/summary
```
