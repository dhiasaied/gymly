# Gymly

> A gym management platform for directors, coaches and members.

## Overview

Gymly is an Angular application that brings the daily operations of a sports club into one French-language interface. Three dedicated spaces serve directors, coaches and members, each with its own dashboard and tools.

The application is a front-end demonstration: accounts, sessions, subscriptions and statistics come from mock data in Angular services.

## Project Objectives

- Centralise gym administration.
- Simplify session and client management for coaches.
- Give members a clear view of their subscription and progress.
- Adapt navigation to each user role.

## Features

### Director

- Overview dashboard
- Subscription, coach and equipment management
- Revenue and activity statistics with charts
- Entry and exit monitoring

### Coach

- Client list and session management
- Custom training programs
- Availability calendar
- Client messages

### Member

- Planning and bookings
- Assigned programs and progress tracking
- Subscription overview
- Coach chat interface

### Account

- Login, registration and password reset
- Role-protected spaces
- Profile management

## Technologies Used

| Technology | Usage |
|---|---|
| Angular 17.3 | Front-end application framework |
| TypeScript 5.4 | Programming language |
| RxJS 7.8 | Reactive data streams |
| Bootstrap 5 and Bootstrap Icons | Layout, components and icons |
| Chart.js | Revenue, activity and progress charts |
| SweetAlert2 | Dialogs and confirmations |
| Angular SSR and Express | Server-side rendering |

## UI/UX Design

Gymly adopts a clean management interface built on Bootstrap blue `#0D6EFD`, with clear status colours and structured cards. Animated particles and lines add energy to the authentication pages, while a shared layout keeps navigation familiar across roles.

## Project Architecture

Features are grouped by role under `components/coach`, `components/director` and `components/user`. `AuthGuard` protects each space, `AuthService` manages the demonstration session and `DataService` provides mock business data. A shared layout adapts its menu to the connected role.

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) 18.13 or later, or 20.9 or later
- npm (installed with Node.js)
- Git

### Setup

```bash
git clone https://github.com/dhiasaied/gymly.git
cd gymly/gymly
npm install
```

## Getting Started

Start the development server:

```bash
npm start
```

Open `http://localhost:4200/`. The page reloads when a source file changes.

Create a production build in `dist/`:

```bash
npm run build
```

Serve the server-side rendered build:

```bash
npm run serve:ssr:gymly
```

Run the unit tests with Karma and Jasmine:

```bash
npm test
```

## Project Structure

```text
gymly/
├── src/app/components/coach/     # Coach space
├── src/app/components/director/  # Director space
├── src/app/components/user/      # Member space
├── src/app/components/shared/    # Common layout
├── src/app/guards/               # Route protection
├── src/app/models/               # Domain models
├── src/app/services/             # Authentication and mock data
├── src/styles/                   # Shared SCSS variables
└── server.ts                     # Express server for SSR
```

## Configuration

No API key or environment file is required. Demonstration accounts are defined in `src/app/services/auth.service.ts`. Bootstrap, Bootstrap Icons and SweetAlert2 styles are loaded from a CDN in `src/index.html`, so an internet connection is needed for the complete design.

## Screenshots & Preview

Screenshots have not been added to this repository yet. To preview the project, run it locally as described in [Getting Started](#getting-started).

## Video Presentation

No video presentation is currently available for this project.

## Performance & Optimization

- Angular production builds optimise and bundle the application.
- Server-side rendering provides the initial page content.
- Mock services avoid network requests for business data.

## Responsive Design

Bootstrap grids and media queries at 768, 992 and 1024 pixels adapt navigation, cards and tables to phones, tablets and desktops.

## Security

`AuthGuard` restricts the director, coach and member spaces. Authentication remains a client-side demonstration: sample credentials are part of the source code and the session is stored in `localStorage`. A real deployment requires server-side authentication, authorisation and password hashing.

## Future Improvements

- Connect the application to a secure API and database.
- Add online subscription payment.
- Provide real-time messaging.
- Integrate access control devices.
- Add broader automated test coverage.

## Author

**Dhia Eddine Saied** - Full Stack Developer and UI/UX Designer

- GitHub: [@dhiasaied](https://github.com/dhiasaied)
- LinkedIn: [saied-dhia](https://www.linkedin.com/in/saied-dhia/)
- TikTok: [@devdhia](https://www.tiktok.com/@devdhia)

## License

© Dhia Eddine Saied — All Rights Reserved.
