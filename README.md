# Freelance Quote Calculator

A freelance quote calculator built with React and TypeScript for my portfolio. Estimate project costs using an hourly rate, working days, and an optional monthly discount.

## Features

- 8-hour workdays and 22-day working months.
- Discounts apply only to full months; remaining days are charged at the regular rate.
- Cost breakdown in USD, with the final total rounded up to the nearest whole dollar.
- Form validation, reset functionality, and a responsive layout.

## Screenshot

![Freelance Quote Calculator preview](docs/screenshot.png)

## Tech Stack

React · TypeScript · Vite · Tailwind CSS · shadcn/ui

## Run Locally

```bash
npm install
npm run dev
```

To check the code, build, and preview the production version:

```bash
npm run lint
npm run build
npm run preview
```

## What I Learned

Controlled forms, custom hooks, sharing state through props, and separating calculation logic from the UI.
