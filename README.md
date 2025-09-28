# 
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn devgit add README.md
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.


=======

## DOMAAP Frontend

Overview

This is the frontend application for the Donor Management Application Platform (DOMAAP). Built using Next.js and Tailwind CSS, it offers a seamless donation experience for both one-off and recurring contributions, integrated securely with Stripe. The app supports multi-step donation flows, user input validation, and a production-grade HTTPS setup.

Tech Stack & Tools
Command	Version	Tool / Framework	Purpose
npm list next	            ==> 15.3.4	Next.js	React-based framework for frontend rendering
node -v	                    ==> 18.20.5	Node.js	JavaScript runtime
npm -v	                    ==> 8.19.4	npm	Node package manager
npm list tailwindcss        ==> 3.4.17	Tailwind CSS	Utility-first CSS styling
mkcert --version	        ==> 1.4.4	mkcert	Local HTTPS certificate support
npm list @stripe/stripe-js	==> 5.10.0	Stripe JS SDK	Securely handle one-off and recurring donations

Git Commands (used for version control)

Command	Purpose
git status	                ==> Check current Git status
git remote -v	            ==> View remote repository URL
git add .	                ==> Stage all changes for commit
git commit -m "message"	Commit staged changes with message
git push origin main	    ==> Push changes to main branch on GitHub
git push origin main --force==>	Force-push local changes to overwrite remote

Force-push local changes to overwrite remote


Useful for Local Testing & Deployment

Command	Purpose
npm run dev	                ==> Start the frontend app in dev mode
npm run build	            ==> Build the production-ready app
npm run start	            ==> Start the production server locally
pwd	                        ==> Print working directory (project path)
ls -a	                    ==> Show hidden files like .env


## Folder Structure
 src/
├── components/ – Reusable UI components
├── pages/ – Next.js page routes
├── services/ – API interaction logic (e.g., Stripe services)
├── styles/ – Global and Tailwind CSS configs
├── utils/ – Utility functions


## Features

-  Fully responsive donation UI (mobile + desktop)
-  Stripe integration for one-off and recurring donations
-  Multi-step donation form with context state management
-  Local development with HTTPS support (via `mkcert`)
-  Logging, error handling, and utility-first CSS (Tailwind)


## Authentication

JWT Cookie-based auth supported via backend APIs

Middleware included to attach tokens to every request

CSRF protection is exempted for Stripe webhook endpoint, verified via Stripe signature headers

## Deployment

Deployed via NGINX reverse proxy pointing to port 3000.

HTTPS supported using Let's Encrypt.

## Setup Instructions

1. Clone the repository:
git clone https://github.com/nawaz5124/frontend-domaap-next.git
cd frontend-domaap-next

2. Install dependencies:
npm install

3.Create an .env.local file:
NEXT_PUBLIC_API_URL=https://your-backend-domain/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
NEXT_PUBLIC_ENV_MODE=development

4.Start development server:
npm run dev

5.Build and run in production:
npm run build
npm run start


## Gmail SMTP Setup : 

Gmail App Passwords method is used for the email notification/SMTP

The credentials are set in the backend (.env) and emails are triggered via the /api/email/ endpoint.

## Core Frontend Concepts Used

Concept / Mechanism Description
Next.js (App Router)    ==>    Used for file-based routing and server-side rendering.
Tailwind CSS            ==>    Utility-first CSS framework for styling UI components.
Environment Variables   ==>    .env.local, .env.IPAddress, etc., used to manage configs per env.
JWT Authentication      ==>    Token-based auth stored in HTTP-only cookies (read/write in frontend).
Stripe Integration      ==>    One-off + Monthly donations using @stripe/react-stripe-js SDK.
React Context API       ==>    Used to share DonationContext, PaymentContext, and more globally.
Modular Folder Structure==>    Pages, Components, Services, Utils separated for maintainability.
Frontend Logging (Custom)==>   Logs frontend events and sends them to /api/frontend-log/ endpoint.
mkcert SSL (Local HTTPS) ==>   Used for generating local certificates to run project over HTTPS locally.
Vercel Config Ready      ==>   .vercel folder and Next.js build output structure are ready for deploy.
Responsive UI            ==>   Tailwind’s responsive classes used to support mobile/tablet/desktop.
Dynamic Routing          ==>   Step-wise donation flow handled using /donate/steps/... dynamic routes.
Form Validation (Basic)  ==>   Controlled inputs with inline validation used across multiple steps.
Page Layout Management   ==>   Shared layouts or wrappers (if used) to keep consistency.
