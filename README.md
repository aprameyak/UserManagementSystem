# User Management System

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white&style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white&style=for-the-badge)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-F38020?logo=cloudflare&logoColor=white&style=for-the-badge)
![Cloudflare D1](https://img.shields.io/badge/Cloudflare%20D1-F38020?logo=cloudflare&logoColor=white&style=for-the-badge)

## About

A full-stack web application for managing user data, built with Next.js, TypeScript, and Cloudflare Workers. The app allows users to perform full CRUD operations with a responsive interface and real-time updates.

## Features

- Create new users  
- Update existing user information  
- View user details  
- Delete users  
- Responsive design  
- Real-time updates  
- Type-safe implementation

## Technology Stack

### Frontend
- Next.js  
- TypeScript  
- React.js  
- CSS

### Backend
- Cloudflare Workers (`backend/`)  
- Cloudflare D1 (SQLite)

To run the API locally: `cd backend && npx wrangler d1 migrations apply ums-db --local && npx wrangler dev`, then set `NEXT_PUBLIC_API_URL=http://localhost:8787`.
