# UserManagementSystem

A full-stack user management app on Next.js and Cloudflare Workers.

## Overview

UserManagementSystem is a CRUD app for user records. A Next.js front end talks to an API running on Cloudflare Workers with a D1 database.

## Features

- Create, update, view and delete users
- Responsive design
- Real-time updates
- Type-safe TypeScript implementation

## Tech Stack

- **Language:** TypeScript, JavaScript
- **Framework:** Next.js, React, Cloudflare Workers
- **Database:** Cloudflare D1 (SQLite)
- **Tools:** Wrangler, Axios, Zod

## Architecture

The front end is a Next.js app in `app/` exported statically and served as Worker assets. The API is a separate Worker in `backend/` (`src/index.js`) with its D1 schema in `backend/migrations/0001_create_users.sql`.

## Getting Started

### Prerequisites

- Node.js and npm
- A Cloudflare account for deployment

### Installation

```sh
git clone https://github.com/aprameyak/UserManagementSystem.git
cd UserManagementSystem
npm install
```

### Usage

Run the API locally:

```sh
cd backend
npx wrangler d1 migrations apply ums-db --local
npx wrangler dev
```

Then run the front end with `NEXT_PUBLIC_API_URL=http://localhost:8787`:

```sh
npm run dev
```

Live site: https://usermanagementsystem.aprameyakannan.com

## License

MIT. See [LICENSE](LICENSE).
